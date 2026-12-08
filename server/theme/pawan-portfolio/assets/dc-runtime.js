/* Minimal runtime for the portfolio's Design Component template.
   Renders <template id="dc-tpl"> with Preact: {{holes}}, <sc-for>, <sc-if>, on* events. */
(function () {
  var h = preact.h;
  var HOLE = /\{\{\s*([^}]+?)\s*\}\}/g;
  var WHOLE = /^\s*\{\{\s*([^}]+?)\s*\}\}\s*$/;

  function lookup(path, scope) {
    if (path === 'true') return true;
    if (path === 'false') return false;
    if (path === 'null') return null;
    if (/^-?\d+(\.\d+)?$/.test(path)) return Number(path);
    var parts = path.split('.'), v = scope;
    for (var i = 0; i < parts.length; i++) {
      if (v == null) return undefined;
      v = v[parts[i]];
    }
    return v;
  }
  function interp(str, scope) {
    return str.replace(HOLE, function (_, p) { var v = lookup(p, scope); return v == null ? '' : String(v); });
  }
  function attrValue(val, scope) {
    var m = val.match(WHOLE);
    return m ? lookup(m[1], scope) : interp(val, scope);
  }
  function children(node, scope) {
    var out = [];
    for (var c = node.firstChild; c; c = c.nextSibling) {
      var r = build(c, scope);
      if (Array.isArray(r)) out.push.apply(out, r); else if (r != null) out.push(r);
    }
    return out;
  }
  function build(node, scope) {
    if (node.nodeType === 3) return node.nodeValue.indexOf('{{') < 0 ? node.nodeValue : interp(node.nodeValue, scope);
    if (node.nodeType !== 1) return null;
    var tag = node.localName;
    if (tag === 'sc-for') {
      var list = attrValue(node.getAttribute('list') || '', scope) || [];
      var as = node.getAttribute('as') || 'item', out = [];
      for (var i = 0; i < list.length; i++) {
        var s = Object.create(scope); s[as] = list[i]; s.$index = i;
        out.push.apply(out, children(node, s));
      }
      return out;
    }
    if (tag === 'sc-if') return attrValue(node.getAttribute('value') || '', scope) ? children(node, scope) : null;
    var props = {}, attrs = node.attributes;
    for (var j = 0; j < attrs.length; j++) {
      var name = attrs[j].name, raw = attrs[j].value;
      if (name.indexOf('hint-') === 0) continue;
      var v = attrValue(raw, scope);
      if (name.slice(0, 2) === 'on') {
        if (typeof v !== 'function') continue;
        if (name === 'onchange' && (tag === 'input' || tag === 'textarea')) name = 'oninput';
        props[name] = v;
      } else if (name === 'value' && tag === 'input') {
        props.value = v == null ? '' : v;
      } else {
        props[name] = v;
      }
    }
    var kids = tag === 'template' ? [] : children(node.content || node, scope);
    return h.apply(null, [tag, props].concat(kids));
  }

  window.DCLogic = function () {};
  window.mountDC = function (opts) {
    var tpl = document.getElementById(opts.template);
    var root = tpl.content.querySelector('x-dc') || tpl.content;
    var Logic = opts.Component;
    // Make the user's Component a Preact component.
    Object.setPrototypeOf(Logic.prototype, preact.Component.prototype);
    Object.setPrototypeOf(Logic, preact.Component);
    Logic.prototype.render = function () {
      var vals = this.renderVals();
      var kids = children(root, vals);
      return kids.length === 1 ? kids[0] : h(preact.Fragment, null, kids);
    };
    preact.render(h(Logic, opts.props || {}), document.getElementById(opts.mount));
  };
})();
