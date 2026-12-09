var $ = (e) => {
  throw TypeError(e);
};
var z = (e, t, i) => t.has(e) || $("Cannot " + i);
var p = (e, t, i) => (z(e, t, "read from private field"), i ? i.call(e) : t.get(e)), M = (e, t, i) => t.has(e) ? $("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, i), I = (e, t, i, s) => (z(e, t, "write to private field"), s ? s.call(e, i) : t.set(e, i), i);
import { UmbWorkspaceRouteManager as j } from "@umbraco-cms/backoffice/workspace";
import { UmbObjectState as Q } from "@umbraco-cms/backoffice/observable-api";
import { tryExecute as d, UmbApiError as ee } from "@umbraco-cms/backoffice/resources";
import { UmbContextBase as te } from "@umbraco-cms/backoffice/class-api";
import { A as q, S as v, W as N } from "./index-BWIODGWM.js";
import { UmbElementMixin as ie } from "@umbraco-cms/backoffice/element-api";
import { LitElement as se, when as h, html as c, css as ae, state as O, customElement as oe } from "@umbraco-cms/backoffice/external/lit";
import { truncateString as ne } from "@umbraco-cms/backoffice/utils";
import { UMB_NOTIFICATION_CONTEXT as re } from "@umbraco-cms/backoffice/notification";
import { UmbContextToken as ue } from "@umbraco-cms/backoffice/context-api";
const ce = "AuthorizedServicesWorkspaceContext", K = new ue(
  ce,
  void 0,
  (e) => {
    var t;
    return ((t = e.getEntityType) == null ? void 0 : t.call(e)) === q;
  }
);
var le = Object.defineProperty, he = Object.getOwnPropertyDescriptor, W = (e) => {
  throw TypeError(e);
}, E = (e, t, i, s) => {
  for (var a = s > 1 ? void 0 : s ? he(t, i) : t, u = e.length - 1, f; u >= 0; u--)
    (f = e[u]) && (a = (s ? f(t, i, a) : f(a)) || a);
  return s && a && le(t, i, a), a;
}, w = (e, t, i) => t.has(e) || W("Cannot " + i), n = (e, t, i) => (w(e, t, "read from private field"), i ? i.call(e) : t.get(e)), b = (e, t, i) => t.has(e) ? W("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, i), P = (e, t, i, s) => (w(e, t, "write to private field"), t.set(e, i), i), r = (e, t, i) => (w(e, t, "access private method"), i), _, m, o, U, A, T, S, g, B, V, L, H, X, k, Z, D, Y, F, G, J;
const pe = "authorized-service-workspace";
let y = class extends ie(se) {
  constructor() {
    super(), b(this, o), b(this, _), b(this, m), this._authenticationMethod = "None", this._sampleRequestResponse = void 0, b(
      this,
      A,
      () => this._authenticationMethod === "OAuth1"
      /* OAuth1 */
    ), b(
      this,
      T,
      () => this._authenticationMethod === "OAuth2AuthorizationCode"
      /* OAuth2AuthorizationCode */
    ), b(
      this,
      S,
      () => this._authenticationMethod === "OAuth2ClientCredentials"
      /* OAuth2ClientCredentials */
    ), b(
      this,
      g,
      () => this._authenticationMethod === "ApiKey"
      /* ApiKey */
    ), this.consumeContext(K, (e) => {
      P(this, _, e), r(this, o, U).call(this);
    }), this.consumeContext(re, (e) => {
      P(this, m, e);
    });
  }
  render() {
    return c`
      ${h(
      this._service,
      () => c`
          <umb-workspace-editor headline="Authorized Services: ${this._service.displayName}" alias="AuthorizedServices.Workspace">
            <umb-body-layout header-transparent header-fit-height>
                ${r(this, o, D).call(this, this._service)}
                ${h(
        this._service.canManuallyProvideToken && n(this, A).call(this),
        () => r(this, o, Y).call(this)
      )}
                ${h(
        this._service.canManuallyProvideToken && (n(this, T).call(this) || n(this, S).call(this)),
        () => r(this, o, F).call(this)
      )}
                ${h(
        this._service.canManuallyProvideApiKey && n(this, g).call(this),
        () => r(this, o, G).call(this)
      )}
                ${r(this, o, J).call(this, this._service)}
              </umb-body-layout>
          </umb-workspace-editor>
        `
    )}
    `;
  }
};
_ = /* @__PURE__ */ new WeakMap();
m = /* @__PURE__ */ new WeakMap();
o = /* @__PURE__ */ new WeakSet();
U = function() {
  n(this, _) && this.observe(n(this, _).data, (e) => {
    e && (this._service = e, this._authenticationMethod = e.authenticationMethod);
  });
};
A = /* @__PURE__ */ new WeakMap();
T = /* @__PURE__ */ new WeakMap();
S = /* @__PURE__ */ new WeakMap();
g = /* @__PURE__ */ new WeakMap();
B = async function() {
  var e;
  if (n(this, S).call(this)) {
    const { data: t } = await d(
      this,
      v.postServiceOauth2ClientCredentials({
        body: {
          alias: this._service.alias
        }
      })
    );
    t && ((e = n(this, m)) == null || e.peek("positive", {
      data: { message: `The '${this._service.displayName}' service has been authorized.` }
    }), r(this, o, k).call(this));
  } else if (n(this, A).call(this)) {
    const { data: t } = await d(
      this,
      v.postServiceOauth1RequestToken({
        body: {
          alias: this._service.alias
        }
      })
    );
    t && (location.href = t);
  } else
    location.href = this._service.authorizationUrl ?? "";
};
V = async function() {
  await d(
    this,
    v.postServiceRevoke({
      body: {
        alias: this._service.alias
      }
    })
  ), r(this, o, k).call(this);
};
L = async function() {
  var s, a, u;
  const e = (s = this.shadowRoot) == null ? void 0 : s.getElementById("inAccessToken"), t = (a = this.shadowRoot) == null ? void 0 : a.getElementById("inTokenSecret");
  if (!e || !t) return;
  const { error: i } = await d(
    this,
    v.postServiceOauth1({
      body: {
        alias: this._service.alias,
        token: e.value,
        tokenSecret: t.value
      }
    })
  );
  i || ((u = n(this, m)) == null || u.peek("positive", {
    data: { message: `The '${this._service.displayName}' service access token and token secret have been saved.` }
  }), e.value = "", r(this, o, k).call(this));
};
H = async function() {
  var i, s;
  const e = (i = this.shadowRoot) == null ? void 0 : i.getElementById("inAccessToken");
  if (!e) return;
  const { error: t } = await d(
    this,
    v.postServiceOauth2({
      body: {
        alias: this._service.alias,
        token: e.value
      }
    })
  );
  t || ((s = n(this, m)) == null || s.peek("positive", {
    data: { message: `The '${this._service.displayName}' service access token has been saved.` }
  }), e.value = "", r(this, o, k).call(this));
};
X = async function() {
  var i, s;
  const e = (i = this.shadowRoot) == null ? void 0 : i.getElementById("inApiKey");
  if (!e) return;
  const { error: t } = await d(
    this,
    v.postServiceApiKey({
      body: {
        alias: this._service.alias,
        apiKey: e.value
      }
    })
  );
  t || ((s = n(this, m)) == null || s.peek("positive", {
    data: { message: `The '${this._service.displayName}' service API key has been saved.` }
  }), e.value = "", r(this, o, k).call(this));
};
k = function() {
  var e;
  (e = n(this, _)) == null || e.load(this._service.alias);
};
Z = async function() {
  var i, s;
  this._sampleRequestResponse = void 0;
  const { data: e, error: t } = await d(
    this,
    v.getServiceByAliasSampleRequest({
      path: {
        alias: this._service.alias
      }
    }),
    { disableNotifications: !0 }
  );
  if (!e || t) {
    const a = t && ee.isUmbApiError(t) ? t.problemDetails : void 0, u = a == null ? void 0 : a.detail, f = (a == null ? void 0 : a.upstreamStatus) ?? ((i = a == null ? void 0 : a.extensions) == null ? void 0 : i.upstreamStatus);
    let R;
    if (u && f) {
      const x = u.indexOf(": "), C = x > 0 ? u.substring(0, x) : "";
      R = C ? `${C} (${f})` : `Provider responded with ${f}`;
    } else
      R = u ? ne(u, 120) : (t == null ? void 0 : t.message) ?? "The sample request did not complete.";
    (s = n(this, m)) == null || s.peek("danger", {
      data: {
        headline: (a == null ? void 0 : a.title) ?? "The sample request failed",
        message: R
      }
    }), u && (this._sampleRequestResponse = "Request: " + this._service.sampleRequest + `\r
Error response: ` + u);
  } else
    this._sampleRequestResponse = "Request: " + this._service.sampleRequest + `\r
Response: ` + JSON.stringify(e, null, 2);
};
D = function(e) {
  return c`
      <uui-box headline="Status">
        <uui-tag size="s" slot="header-actions" color="${e.isAuthorized ? "positive" : "danger"}">
          ${e.isAuthorized ? "Authorized" : "Not Authorized"}
        </uui-tag>        
        <p><b>${e.displayName}</b> has been configured as an authorized service.</p>
        ${h(
    e.isAuthorized,
    () => c`
            <div>
              ${h(
      e.sampleRequest,
      () => c`
                  <uui-button
                    label="Verify Sample Request"
                    look="outline"
                    @click=${r(this, o, Z)}></uui-button>
                `
    )}
              ${h(
      n(this, A).call(this) || n(this, T).call(this) || n(this, S).call(this),
      () => c`
                  <uui-button
                    label="Revoke Access"
                    look="primary"
                    color="danger"
                    @click=${r(this, o, V)}></uui-button>
                `
    )}

              ${h(
      this._sampleRequestResponse,
      () => c`
                    <div id="sample-response">
                      <div>${this._sampleRequestResponse}</div>
                    </div>`
    )}
            </div>
          `
  )}

        ${h(
    !e.isAuthorized && !n(this, g).call(this),
    () => c`
            <div>
              <p>To authorize the service click to sign-in to the provider's portal, confirm the permission request and return to Umbraco.</p>
              <uui-button
                label="Authorize Service"
                look="primary"
                color="positive"
                @click=${r(this, o, B)}></uui-button>
            </div>
          `
  )}

      </uui-box>
      `;
};
Y = function() {
  return c`
       <uui-box headline="Provide OAuth1 Access Token and Token Secret">
          <p>Enter service access token and token secret</p>
          <p>This service is configured indicating that an access token and a token secret can be generated via the service's developer portal. Once you have obtained them you can copy and paste them here to authorize the service.</p>
          <div>
            <uui-form>
              <uui-form-layout-item class="form-item">
                <uui-label for="inAccessToken" slot="label">Access Token</uui-label>
                <uui-input id="inAccessToken" name="access_token" type="text" label="Access Token"></uui-input>
              </uui-form-layout-item>
              <uui-form-layout-item class="form-item">
                <uui-label for="inTokenSecret" slot="label">Token Secret</uui-label>
                <uui-input id="inTokenSecret" name="token_secret" type="text" label="Token Secret"></uui-input>
              </uui-form-layout-item>
              <div>
                <uui-button
                  label="Save"
                  look="primary"
                  color="positive"
                  @click=${r(this, o, L)}></uui-button>
              </div>
            </uui-form>
          </div>
       </uui-box>
    `;
};
F = function() {
  return c`
      <uui-box headline="Provide Token">
        <p>Enter service access token</p>
        <p>This service is configured indicating that a token can be generated via the service's developer portal. Once you have obtained one you can copy and paste it here to authorize the service.</p>
        <div>
          <uui-form>
            <uui-form-layout-item class="form-item">
              <uui-label for="inAccessToken" slot="label">Access Token</uui-label>
              <uui-input id="inAccessToken" name="access_token" type="text" label="Access Token"></uui-input>
            </uui-form-layout-item>
            <div>
              <uui-button
                label="Save"
                look="primary"
                color="positive"
                @click=${r(this, o, H)}></uui-button>
            </div>
          </uui-form>
        </div>
      </uui-box>
    `;
};
G = function() {
  return c`
      <uui-box headline="Provide API Key">
        <p>Enter service API key</p>
        <p>
          This service is configured indicating that an API key can be created via the service's developer portal.
          Once you have obtained one you can copy and paste it here to authorize the service.
        </p>
        <div>
          <uui-form>
            <uui-form-layout-item class="form-item">
              <uui-label for="inApiKey" slot="label">Api Key</uui-label>
              <uui-input id="inApiKey" name="api_key" type="text" label="Api Key"></uui-input>
            </uui-form-layout-item>
            <div>
              <uui-button
                label="Save"
                look="primary"
                color="positive"
                @click=${r(this, o, X)}></uui-button>
            </div>
          </uui-form>
        </div>
      </uui-box>
    `;
};
J = function(e) {
  return c`
      <uui-box headline="Settings">
        <uui-table>
          <uui-table-head>
            <uui-table-head-cell>Key</uui-table-head-cell>
            <uui-table-head-cell>Value</uui-table-head-cell>
          </uui-table-head>
          ${Object.entries(e.settings).map(([t, i]) => c`<uui-table-row>
              <uui-table-cell>${t}</uui-table-cell>
              <uui-table-cell>${i}</uui-table-cell>
            </uui-table-row>`)}
        </uui-table>
      </uui-box>
    `;
};
y.styles = [
  ae`
      uui-box + uui-box {
        margin-top: var(--uui-size-8);
      }

      #sample-response {
        background: var(--uui-color-disabled);
        border-radius: var(--uui-border-radius);
        border: 2px solid var(--uui-color-default);
        margin-top: var(--uui-size-8);
      }

      #sample-response div {
        font-family: Consolas, Menlo, Monaco, Lucida Console, Liberation Mono, DejaVu Sans Mono, Bitstream Vera Sans Mono, Courier New, monospace, serif;
        font-size: 12px;
        min-height: 48px;
        max-height: 512px;
        overflow: auto;
        white-space: pre;
        padding: var(--uui-size-3) var(--uui-size-7);
      }

      .form-item uui-input {
          width: 40%;
      }
    `
];
E([
  O()
], y.prototype, "_service", 2);
E([
  O()
], y.prototype, "_authenticationMethod", 2);
E([
  O()
], y.prototype, "_sampleRequestResponse", 2);
y = E([
  oe(pe)
], y);
var l;
class ge extends te {
  constructor(i) {
    super(i, N);
    M(this, l);
    I(this, l, new Q(void 0)), this.data = p(this, l).asObservable(), this.alias = p(this, l).asObservablePart((s) => s == null ? void 0 : s.alias), this.name = p(this, l).asObservablePart((s) => s == null ? void 0 : s.displayName), this.provideContext(K, this), this.workspaceAlias = N, this.routes = new j(i), this.routes.setRoutes([
      {
        path: "edit/:alias",
        component: y,
        setup: (s, a) => {
          const u = a.match.params.alias;
          this.load(u);
        }
      }
    ]);
  }
  async load(i) {
    const { data: s } = await d(
      this,
      v.getServiceByAlias({ path: { alias: i } })
    );
    s && p(this, l).update(s);
  }
  getData() {
    return p(this, l).getValue();
  }
  getEntityType() {
    return q;
  }
  getName() {
    var i;
    return (i = p(this, l).getValue()) == null ? void 0 : i.displayName;
  }
  destroy() {
    p(this, l).destroy(), super.destroy();
  }
}
l = new WeakMap();
export {
  ge as AuthorizedServiceWorkspaceContext,
  ge as api
};
//# sourceMappingURL=workspace.context-Bx_AL8_4.js.map
