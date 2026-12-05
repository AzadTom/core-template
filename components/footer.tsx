
export function Footer() {
  return (
    <footer className="footer wrapper bg-black text-white relative pt-10 xl:pt-14 pb-6.5 lg:pb-15 xl:pb-6 -mt-5">
      <div className="header-logo filter brightness-0 invert mb-10 2xl:mb-12.5 3xl:mb-17 w-36 xl:mb-9.5 md:w-footer-logo-xl 2xl:w-footer-logo-2xl">
        <a href="/" className="custom-logo-link" rel="home" aria-current="page">
          <img width="211" height="35" src="/reference/media/Logo-4.svg" className="custom-logo" alt="Alva Commerce" decoding="async" />
        </a>
      </div>
      <div className="grid lg:grid-cols-3 items-end gap-10 lg:gap-0 pb-7.5 xl:pb-6.5">
        <div className="lg:col-span-2 lg:grid lg:grid-cols-[2.3fr_1fr] xl:grid-cols-2 xl:gap-4">
          <div className="flex flex-col gap-6 2xl:gap-8">
            <h4 className="text-title-h3-mb md:text-title-h4 xl:text-title-h4-xl 2xl:text-title-h4-2xl">Let's collaborate!</h4>
            <a href="https://alvacommerce.com/contact" className="btn-footer-white">
              <span>Get in touch with us</span>
              <span className="text-base material-symbols-outlined">north_east</span>
            </a>
          </div>
        </div>
        <ul className="widget_block lg:row-span-2 flex flex-col gap-1.5 text-title-h8 xl:text-title-h8-xl 2xl:text-title-h8-2xl">
          <li className="select-none">
            <a href="mailto:info@alvacommerce.com">
              <span className="__cf_email__">info@alvacommerce.com</span>
            </a>
          </li>
          <li className="select-none">
            <a href="tel:+421552304855">+421 552 304 855</a>
          </li>
        </ul>
        <div className="widget_block xl:col-span-2 lg:mt-10 xl:mt-22.5 2xl:mt-29.5 flex flex-col gap-1.5">
          <p className="text-grey text-caption xl:text-caption-xl 2xl:text-caption-2xl">Average referral rating</p>
          <div>
            <a href="https://clutch.co/profile/alva-commerce-sro#reviews-sg-accordion" target="_blank">
              <img decoding="async" src="/reference/theme/assets/images/footer/clutch-widget.svg" alt="Alva Commerce" loading="lazy" />
            </a>
          </div>
        </div>
      </div>
      <div className="grid gap-10 lg:grid-cols-3 lg:gap-14.5 xl:gap-0 md:pt-7.5 2xl:pt-16 pb-10 lg:pb-15 xl:pb-21 2xl:pb-37 md:border-t md:border-white md:border-opacity-20">
        <div className="footer-columns">
          <div className="footer-column 2xl:first:mr-20">
            <div className="column-title" role="heading" aria-level={3}>Services</div>
            <ul className="column-list">
              <li className="select-none footer_btn-line">
                <a href="https://alvacommerce.com/web-development" className="column-link">Custom web development</a>
              </li>
              <li className="select-none footer_btn-line">
                <a href="https://alvacommerce.com/magento-e-commerce-development/" className="column-link">Magento Development</a>
              </li>
              <li className="select-none footer_btn-line">
                <a href="https://alvacommerce.com/shopify-development" className="column-link">Shopify Development</a>
              </li>
              <li className="select-none footer_btn-line">
                <a href="https://alvacommerce.com/pwa-development" className="column-link">Progressive web application</a>
              </li>
              <li className="select-none footer_btn-line">
                <a href="https://alvacommerce.com/laravel-development" className="column-link">Laravel Development</a>
              </li>
              <li className="select-none footer_btn-line">
                <a href="https://alvacommerce.com/hyva-theme" className="column-link">Hyva theme Development</a>
              </li>
            </ul>
          </div>
          <div className="footer-column">
            <div className="column-title" role="heading" aria-level={3}>Audits and improvements</div>
            <ul className="column-list">
              <li className="select-none footer_btn-line">
                <a href="https://alvacommerce.com/ui-ux-audit-services-for-e-commerce-businesses" className="column-link">UI / IX audit</a>
              </li>
              <li className="select-none footer_btn-line">
                <a href="https://alvacommerce.com/magento-2-audit" className="column-link">Magento 2 Technical Audit</a>
              </li>
              <li className="select-none footer_btn-line">
                <a href="https://alvacommerce.com/website-speed-optimization" className="column-link">Website Speed Optimization</a>
              </li>
              <li className="select-none footer_btn-line">
                <a href="https://alvacommerce.com/magento-performance-and-speed-optimization/" className="column-link">Magento Performance Optimization</a>
              </li>
            </ul>
          </div>
          <div className="footer-column">
            <div className="column-title" role="heading" aria-level={3}>Solution</div>
            <ul className="column-list">
              <li className="select-none footer_btn-line">
                <a href="https://alvacommerce.com/crm-development" className="column-link">CRM Development</a>
              </li>
              <li className="select-none footer_btn-line">
                <a href="https://alvacommerce.com/erp-development" className="column-link">ERP Development</a>
              </li>
            </ul>
          </div>
        </div>
        <div>
          <div className="widget_block achievements-list">
            <ul className="flex flex-row gap-5 2xl:gap-6.5 items-center">
              <li className="select-none h-6.5 2xl:h-8">
                <img decoding="async" src="/reference/theme/assets/images/footer/ecommerce-developers.webp" alt="Top IT Companies Badge" title="" className="h-full w-auto" />
              </li>
              <li className="select-none h-6.5 2xl:h-8">
                <a target="_blank" href="https://itrate.co/web-developers/ecommerce">
                  <img decoding="async" src="/reference/theme/assets/images/footer/it-rate.webp" className="h-full w-auto" alt="E-commerce" />
                </a>
              </li>
              <li className="select-none h-6.5 2xl:h-8">
                <a href="https://topwebdevelopmentcompanies.com/ua/top-10/magento/ecommerce-development/ukraine" target="_blank">
                  <img decoding="async" src="/reference/theme/assets/images/footer/top-app-development-companies.png" alt="ecommerce developers ukraine" title="eCommerce Developers Ukraine" className="h-full w-auto" />
                </a>
              </li>
              <li className="select-none h-6.5 2xl:h-8">
                <img decoding="async" src="/reference/media/web_dev-1.png.webp" alt="ecommerce developers ukraine" className="h-full w-auto" title="eCommerce Developers Ukraine" />
              </li>
              <li className="select-none h-6.5 2xl:h-8">
                <a href="/reference/theme/assets/images/footer/top-app-development-companies.webp" target="_blank">
                  <img decoding="async" src="/reference/theme/assets/images/footer/top-software-developers.webp" alt="ecommerce developers ukraine" className="h-full w-auto" title="eCommerce Developers Ukraine" />
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-10">
        <div className="footer-list md:max-w-[34.5rem] xl:max-w-full">
          <span className="text-white/40 text-subtitle xl:text-chip-xl 2xl:text-chip-2xl">2026</span>
          <div className="copyright widget_block widget_text">
            <p className="wp-block-paragraph">Alva Commerce</p>
          </div>
          <div className="menu-container">
            <ul id="menu-items" className="menu">
              <li id="menu-item-8972" className="menu-item menu-item-type-post_type menu-item-object-page menu-item-8972">
                <a href="https://alvacommerce.com/terms-of-use/">Terms of Use</a>
              </li>
              <li id="menu-item-8973" className="menu-item menu-item-type-post_type menu-item-object-page menu-item-8973">
                <a href="https://alvacommerce.com/code-of-conduct/">Code of Conduct</a>
              </li>
              <li id="menu-item-8974" className="menu-item menu-item-type-post_type menu-item-object-page menu-item-8974">
                <a href="https://alvacommerce.com/privacy-policy/">Privacy Policy</a>
              </li>
              <li id="menu-item-8975" className="menu-item menu-item-type-post_type menu-item-object-page menu-item-8975">
                <a href="https://alvacommerce.com/ethics-compliance-program/">{"Ethics & Compliance Program"}</a>
              </li>
            </ul>
          </div>
          <div className="widget_text contact-info widget_custom_html">
            <div className="textwidget custom-html-widget">
              <address>
                <span>Košice, Slovakia</span>
                <a href="tel:+421552304855">+421 552 304 855</a>
              </address>
            </div>
          </div>
        </div>
        <ul className="flex flex-row gap-5 xl:gap-2 profile-links widget_block">
          <li className="select-none">
            <a href="https://www.linkedin.com/company/alva-commerce/" target="_blank">
              <img loading="lazy" decoding="async" src="/reference/theme/assets/images/footer/linkedin.svg" alt="" width="32" height="32" className="profile-icon" />
            </a>
          </li>
          <li className="select-none">
            <a href="https://clutch.co/profile/alva-commerce-sro#highlights" target="_blank">
              <img loading="lazy" decoding="async" src="/reference/theme/assets/images/footer/clutch.svg" alt="" width="32" height="32" className="profile-icon" />
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
