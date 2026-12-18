/* In-browser Python runner (Pyodide, loaded on first use from jsDelivr). */
(function () {
  'use strict';
  const PYODIDE_VERSION = '0.26.4';
  const BASE = `https://cdn.jsdelivr.net/pyodide/v${PYODIDE_VERSION}/full/`;
  let pyPromise = null;

  const HELPER = `
import sys, io, os, time, traceback, linecache, warnings
os.environ['MPLBACKEND'] = 'AGG'   # draw figures off-screen; they are returned as PNG images
warnings.filterwarnings('ignore', message='.*(non-interactive|non-GUI backend).*')

def __aiea_figures():
    # collect every open matplotlib figure as base64 PNG, then close them all
    plt = sys.modules.get('matplotlib.pyplot')
    if plt is None:
        return []
    import base64
    out = []
    for num in plt.get_fignums():
        b = io.BytesIO()
        try:
            plt.figure(num).savefig(b, format='png', dpi=96, bbox_inches='tight')
            out.append(base64.b64encode(b.getvalue()).decode('ascii'))
        except Exception as e:
            print('(could not render figure: %s)' % e)
    plt.close('all')
    return out

class _Timeout(BaseException):
    pass

# --- a synchronous asyncio loop, so asyncio.run() works inside the browser runner ---
import asyncio as _asyncio
from asyncio import events as _events, base_events as _base_events

class _FakeSelector:
    def select(self, timeout=None):
        if timeout:
            time.sleep(min(timeout, 60))
        return []
    def close(self):
        pass

class _SyncLoop(_base_events.BaseEventLoop):
    def __init__(self):
        super().__init__()
        self._selector = _FakeSelector()
    def _process_events(self, event_list):
        pass
    def _write_to_self(self):
        pass

def _sync_asyncio_run(main, *, debug=None, loop_factory=None):
    outer = _events._get_running_loop()
    _events._set_running_loop(None)
    loop = _SyncLoop()
    try:
        _asyncio.set_event_loop(loop)
        return loop.run_until_complete(main)
    finally:
        try:
            loop.run_until_complete(loop.shutdown_asyncgens())
        finally:
            loop.close()
            _events._set_running_loop(outer)

_asyncio.run = _sync_asyncio_run

def __aiea_run(code, check, limit=8.0):
    g = {'__name__': '__main__'}
    buf = io.StringIO()
    old_out, old_err = sys.stdout, sys.stderr
    sys.stdout = sys.stderr = buf
    start = time.time()
    counter = [0]
    def local_tracer(frame, event, arg):
        counter[0] += 1
        if counter[0] % 5000 == 0 and time.time() - start > limit:
            raise _Timeout()
        return local_tracer
    def tracer(frame, event, arg):
        # only watch the learner's own code; library code (timeit, json...) runs untraced
        if frame.f_code.co_filename in ('<your code>', '<checks>'):
            return local_tracer
        return None
    ok, check_ok = True, None
    _mods_before = set(sys.modules)
    _path_before = list(sys.path)
    linecache.cache['<your code>'] = (len(code), None, code.splitlines(True), '<your code>')
    if check:
        linecache.cache['<checks>'] = (len(check), None, check.splitlines(True), '<checks>')
    try:
        sys.settrace(tracer)
        try:
            exec(compile(code, '<your code>', 'exec'), g)
        finally:
            sys.settrace(None)
        if check:
            try:
                exec(compile(check, '<checks>', 'exec'), g)
                check_ok = True
            except AssertionError as e:
                check_ok = False
                msg = str(e) or 'an expected condition did not hold'
                print('\\n\\u2717 Check failed: ' + msg)
            except Exception:
                check_ok = False
                et, ev, tb = sys.exc_info()
                print('\\n\\u2717 Check could not run:')
                traceback.print_exception(et, ev, tb.tb_next)
    except _Timeout:
        ok = False
        print('\\n\\u23f1 Stopped after %.0f s: the code is taking too long (infinite loop?).' % limit)
    except SystemExit:
        pass
    except BaseException:
        ok = False
        et, ev, tb = sys.exc_info()
        traceback.print_exception(et, ev, tb.tb_next)
    finally:
        sys.settrace(None)
        sys.stdout, sys.stderr = old_out, old_err
        # forget modules created by this run (e.g. files written to a temp folder) so the next run starts fresh
        import tempfile as _tf
        _tmp = _tf.gettempdir()
        for _name in set(sys.modules) - _mods_before:
            _f = getattr(sys.modules.get(_name), '__file__', None) or ''
            if _f.startswith(_tmp) or _f.startswith('/home/pyodide'):
                sys.modules.pop(_name, None)
        sys.path[:] = _path_before
    try:
        figs = __aiea_figures()
    except Exception:
        figs = []
    return ok, check_ok, buf.getvalue(), figs
`;

  function loadScript(src) {
    return new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = src; s.onload = resolve; s.onerror = () => reject(new Error('Could not load ' + src));
      document.head.appendChild(s);
    });
  }

  function getPyodide() {
    if (!pyPromise) {
      pyPromise = (async () => {
        if (!window.loadPyodide) await loadScript(BASE + 'pyodide.js');
        const py = await window.loadPyodide({ indexURL: BASE });
        py.setStdin({ stdin: () => { const v = window.prompt('Your program is asking for input():'); return v === null ? '' : v; } });
        py.runPython(HELPER);
        return py;
      })();
      pyPromise.catch(() => { pyPromise = null; });
    }
    return pyPromise;
  }

  async function run(code, check) {
    const py = await getPyodide();
    const all = code + '\n' + (check || '');
    try { await py.loadPackagesFromImports(all); } catch (e) { /* package unavailable: the import error will show */ }
    if (/zoneinfo/.test(all)) { try { await py.loadPackage('tzdata'); } catch (e) { /* ignore */ } }
    const fn = py.globals.get('__aiea_run');
    const res = fn(code, check || null);
    const [ok, checkOk, output, figs] = res.toJs();
    res.destroy && res.destroy();
    return { ok, checkOk, output, images: Array.from(figs || []) };
  }

  /* packages the code imports that Pyodide has to download first (numpy, matplotlib, …) */
  const HEAVY = /^\s*(?:import|from)\s+(numpy|pandas|scipy|sklearn|matplotlib|sympy|networkx|pydantic)\b/m;
  function needsPackages(code) { return HEAVY.test(code || ''); }

  window.PyRunner = {
    run,
    needsPackages,
    isReady: () => !!pyPromise,
    warm: () => getPyodide().catch(() => {}),
  };
})();
