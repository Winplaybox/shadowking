'use strict';

const DEFAULTS = { shadow_type: 'soft', padding: false, margin: false };

/**
 * Adds a tasteful box-shadow to every element with the `.shadowking` class.
 * @param {{shadow_type?: 'hard'|'soft', padding?: boolean, margin?: boolean}} [options]
 */
function shadowking(options = {}) {
  if (typeof document === 'undefined') return;

  const opts = { ...DEFAULTS, ...options };
  const blur = opts.shadow_type === 'hard' ? '0px' : '15px';

  document.querySelectorAll('.shadowking').forEach((el) => {
    el.style.boxShadow = `10px 10px ${blur} 1px rgba(0,0,0,0.12)`;
    if (opts.padding) el.style.padding = '1em';
    if (opts.margin) el.style.margin = '1em';
  });
}

module.exports = { shadowking };
module.exports.default = shadowking;
