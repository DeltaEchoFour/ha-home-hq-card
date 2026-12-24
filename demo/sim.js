// Simulated Home Assistant: states + callService that answers after a delay.
function makeSim(states, opts) {
  opts = Object.assign({ delay: 300, code: '4321', dead: [], fail: [] }, opts || {});
  const calls = [], subs = [];
  const st = {}; Object.keys(states).forEach(id => { st[id] = { entity_id: id, state: states[id].state, attributes: Object.assign({}, states[id].attributes), last_updated: '0' }; });
  let n = 0;
  const hass = { states: st, entities: {}, callWS: async () => ({}) };
  const push = () => subs.forEach(f => f(Object.assign({}, hass, { states: Object.assign({}, st) })));
  const set = (id, state, attrs) => { st[id] = { entity_id: id, state, attributes: Object.assign({}, st[id].attributes, attrs), last_updated: String(++n) }; push(); };
  hass.callService = async (dom, svc, data, target, notify) => {
    const ids = [].concat(data.entity_id || []); calls.push([dom + '.' + svc, JSON.parse(JSON.stringify(data))]);
    if (ids.some(i => opts.fail.includes(i))) throw new Error('Device refused');
    setTimeout(() => ids.forEach(id => {
      if (opts.dead.includes(id) || !st[id]) return;
      const a = st[id].attributes;
      if (svc === 'turn_on' && dom === 'light') { const b = data.brightness_pct != null ? Math.round(data.brightness_pct * 2.55) : (a.brightness || 178); return set(id, 'on', (a.supported_color_modes || []).join() === 'onoff' ? {} : { brightness: b }); }
      if (svc === 'turn_off' && dom === 'light') return set(id, 'off', { brightness: null });
      if (dom === 'script') return id.includes('tv_on') ? Object.keys(st).filter(k => /tv$/.test(k)).slice(0, 1).forEach(k => set(k, 'on', {})) : null;
      if (svc === 'set_percentage') return set(id, 'on', { percentage: data.percentage });
      if (svc === 'turn_on') return set(id, 'on', {});
      if (svc === 'turn_off') return set(id, 'off', {});
      if (svc === 'open_cover' && a.device_class === 'garage') { set(id, 'opening', {}); return setTimeout(() => set(id, 'open', {}), opts.delay * 3); }
      if (svc === 'close_cover' && a.device_class === 'garage') { set(id, 'closing', {}); return setTimeout(() => set(id, 'closed', {}), opts.delay * 3); }
      if (svc === 'open_cover') return set(id, 'open', { current_position: 100 });
      if (svc === 'close_cover') return set(id, 'closed', { current_position: 0 });
      if (svc === 'set_cover_position') return set(id, data.position ? 'open' : 'closed', { current_position: data.position });
      if (svc === 'lock') return set(id, 'locked', {});
      if (svc === 'unlock') return set(id, 'unlocked', {});
      if (svc === 'select_option') return set(id, data.option, {});
      if (svc === 'set_temperature') return set(id, st[id].state, data.temperature != null ? { temperature: data.temperature } : { target_temp_low: data.target_temp_low, target_temp_high: data.target_temp_high });
      if (svc === 'set_hvac_mode') { const m = data.hvac_mode; return set(id, m, m === 'heat_cool' ? { temperature: null, target_temp_low: 68, target_temp_high: 74, hvac_action: 'idle' } : { temperature: m === 'off' ? null : 72, target_temp_low: null, target_temp_high: null, hvac_action: m === 'off' ? 'off' : m === 'cool' ? 'cooling' : 'idle' }); }
      if (svc === 'alarm_arm_home') return set(id, 'armed_home', { code_format: 'number', code_arm_required: true });
      if (svc === 'alarm_arm_away') return set(id, 'arming', { code_format: 'number', code_arm_required: true });
      if (svc === 'alarm_disarm' && data.code === opts.code) return set(id, 'disarmed', { code_format: null, code_arm_required: false });
    }), opts.delay);
  };
  return { hass, calls, set, st, opts, on: f => { subs.push(f); f(Object.assign({}, hass, { states: Object.assign({}, st) })); } };
}
if (typeof module !== 'undefined') module.exports = makeSim;
