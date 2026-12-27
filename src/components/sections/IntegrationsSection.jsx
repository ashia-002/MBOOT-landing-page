import { WhatsAppLogo, MessengerLogo, FacebookLogo, ERPNextLogo, WebsiteLogo } from '../BrandLogos';

export default function IntegrationsSection() {
  return (
    <section className="mboot-integrations" aria-labelledby="integrations-title">
      <div className="mboot-container">
        <div className="mboot-integrations__grid">
          <div className="mboot-integrations__intro">
            <h2 id="integrations-title" data-i18n="sec2_title">Connect your business channels</h2>
            <p data-i18n="sec2_sub">
              Bring customer conversations, social touchpoints and business systems into a single connected workflow.
            </p>
          </div>

          <div className="mboot-integrations__groups" aria-label="Connected channels and external systems">
            <div className="mboot-integrations__group">
              <span className="mboot-integrations__group-label" data-i18n="sec2_group_channels">Customer channels</span>
              <ul className="mboot-integrations__list">
                <li className="mboot-integration-item">
                  <WhatsAppLogo />
                  <span>WhatsApp</span>
                </li>
                <li className="mboot-integration-item">
                  <MessengerLogo />
                  <span>Messenger</span>
                </li>
                <li className="mboot-integration-item">
                  <FacebookLogo />
                  <span>Facebook</span>
                </li>
                <li className="mboot-integration-item">
                  <WebsiteLogo />
                  <span data-i18n="int_website">Your website</span>
                </li>
              </ul>
            </div>

            <div className="mboot-integrations__group mboot-integrations__group--erp">
              <span className="mboot-integrations__group-label" data-i18n="sec2_group_backoffice">Connected back office</span>
              <ul className="mboot-integrations__list">
                <li className="mboot-integration-item mboot-integration-item--erp">
                  <ERPNextLogo />
                  <span>ERPNext</span>
                </li>
              </ul>
            </div>
          </div>

          <p className="mboot-integrations__note" data-i18n="sec2_note">
            Your business channels and ERPNext accounts connect directly into MBOOT while retaining their own identities and access controls.
          </p>
        </div>
      </div>
    </section>
  );
}
