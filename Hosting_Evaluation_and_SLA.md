# Kyankima Women's Cooperative: Hosting Evaluation, Recommendation & SLA

## 1. Design Justification & Content Traceability

The website prototype is a fully functional, mobile-responsive 6-page site built specifically for the Kyankima Women's Cooperative. Every page and content element traces directly to the Content Inventory and Information Architecture:

### Content Inventory Traceability Table

| Page           | Content Inventory IDs | What It Contains                                                              |
|----------------|----------------------|-------------------------------------------------------------------------------|
| Home           | C11, C12, C04, C07   | Welcome message, navigation labels, featured products, health tips preview    |
| About Us       | C01, C02, C03        | Mission statement, cooperative history timeline, member/leadership photos     |
| Our Products   | C04, C05, C06        | All 23 product listings with photos, descriptions, prices, and categories     |
| Health Tips    | C07, C08             | Monthly health articles (6 tips), health worker profiles (3 contributors)     |
| FAQs           | C09                  | All 15 customer FAQs grouped into 4 categories with accordion interaction     |
| Contact Us     | C10                  | Phone, WhatsApp, email, address, chairperson details, and enquiry form        |

### Information Architecture Traceability

The site follows the **Topic-Based Architecture** specified in the IA, with a flat, shallow hierarchy of 1 root page + 5 main sections. This matches the proposed site map exactly:

```
HOME (index.html)
├── ABOUT US (about.html)
├── OUR PRODUCTS (products.html)
├── HEALTH TIPS (health.html)
├── FAQs (faqs.html)
└── CONTACT US (contact.html)
```

### Design Deviations & Justification

1. **Deviation:** Used Font Awesome icons instead of product photographs.
   **Reason:** The actual smartphone photos from Nalwoga's phone are not available for the prototype. Icons provide consistent, lightweight visual representation that loads instantly on 2G/3G mobile data — critical for KWC's target audience on MTN/Airtel Uganda networks.

2. **Deviation:** Added "Available" and "Seasonal" badges to agricultural products.
   **Reason:** Fresh produce availability fluctuates seasonally in Uganda. This UI element manages customer expectations before they attempt to order, reducing unnecessary calls to Nalwoga.

3. **Deviation:** Health Tips page includes 6 tips instead of 3 (current + archive).
   **Reason:** The IA specified both "Current Month's Tips" and a "Tips Archive." Including past months' tips demonstrates the archive functionality and shows the site will accumulate content over time.

---

## 2. Hosting Evaluation

The cooperative requires a hosting solution that balances the UGX 12,000,000 grant budget, serves a primarily mobile audience on Ugandan mobile data, and remains sustainable after the grant period.

### Option 1: Ugandan Shared Hosting (UGX 180,000 / year)

| Criterion       | Assessment |
|-----------------|------------|
| **Budget**      | Very affordable (UGX 180,000 = approx. $48 USD/year). Predictable annual cost that can be sustained from product sales revenue after the grant period. |
| **Audience**    | Servers located in or near East Africa provide faster loading times for customers on MTN/Airtel 3G/4G in Mukono and Kampala. Lower latency than US/EU servers. |
| **Long-term**   | Includes **cPanel** for easy management, **custom email** (info@kyankimawomen.org) for professional credibility, and **local telephone support** in English and Luganda. |
| **Limitations** | Shared resources mean performance may degrade if the server is overloaded by other tenants. No built-in CDN for global performance. |

### Option 2: GitHub Pages (Free)

| Criterion       | Assessment |
|-----------------|------------|
| **Budget**      | 100% free with no hosting fees — ideal for a budget-constrained cooperative. |
| **Audience**    | Uses GitHub's global CDN, providing fast load times worldwide. However, servers are US/EU-based, adding ~100ms latency for Ugandan users. |
| **Long-term**   | **No email hosting** — the cooperative would need a separate Gmail or paid Google Workspace account. **No cPanel** — updating the site requires Git knowledge, which is a steep learning curve for Nalwoga and the members. |
| **Limitations** | Static files only (no server-side processing). The site URL would be `username.github.io` unless a custom domain is configured separately. No local technical support. |

### Option 3: Pay-As-You-Go Cloud (Netlify / AWS)

| Criterion       | Assessment |
|-----------------|------------|
| **Budget**      | Netlify's free tier covers the cooperative's needs (100GB bandwidth/month, custom domains, HTTPS). AWS Free Tier expires after 12 months. |
| **Audience**    | Excellent global CDN performance with edge servers that may include African PoPs. Automatic HTTPS and HTTP/2 for faster mobile loading. |
| **Long-term**   | Netlify's drag-and-drop deployment is simpler than GitHub Pages. However, **no email hosting** is included. AWS costs become unpredictable after the free tier ends or if traffic spikes occur. |
| **Limitations** | AWS pay-as-you-go risks unpredictable billing if the site receives unexpected traffic. Neither platform offers local Ugandan telephone support. |

### Recommendation: Netlify (Free Tier)

**I recommend Netlify's free tier** as the primary hosting platform for the following reasons:

1. **Zero Cost:** The free tier provides 100GB bandwidth/month, custom domain support, automatic HTTPS/SSL, and continuous deployment — all at no cost. This preserves the entire UGX 12,000,000 grant for other cooperative needs.

2. **Simplicity:** Netlify supports drag-and-drop deployment — Nalwoga or a trained member can update the site by simply dragging the website folder into the Netlify dashboard. No Git knowledge is required.

3. **Performance:** Netlify's global CDN ensures fast page loads for mobile users on MTN/Airtel. Automatic HTTPS and HTTP/2 compression improve load times on slow 3G connections — directly benefiting KWC's target audience.

4. **Custom Domain:** The cooperative can connect `www.kyankimawomen.org` to the Netlify site for free. Domain registration (approx. $10-15/year for .org) is the only cost.

5. **No Billing Risk:** Unlike AWS, Netlify's free tier has no surprise charges. The cooperative will never receive an unexpected bill.

6. **Email Solution:** For professional email (`info@kyankimawomen.org`), the cooperative can use a separate affordable email service like Zoho Mail (free for up to 5 users) or forward to an existing Gmail address.

---

## 3. Service Level Agreement (SLA) Draft

### SERVICE LEVEL AGREEMENT

**Between:** Netlify, Inc. (The Provider)
**And:** Kyankima Women's Cooperative (The Client)
**Effective Date:** Upon deployment of www.kyankimawomen.org
**Service Plan:** Netlify Free Tier (Starter)

---

**1. Service Scope**

The Provider agrees to supply:
- Static website hosting for www.kyankimawomen.org
- Automatic SSL/TLS certificate (Let's Encrypt) for HTTPS encryption
- Global Content Delivery Network (CDN) for optimised content delivery
- Up to 100GB bandwidth per month
- Custom domain configuration
- Drag-and-drop site deployment capability

**2. Uptime Guarantee**

The Provider targets **99.99% uptime** for its global CDN and hosting infrastructure. While the free tier does not include a formal SLA with financial compensation, Netlify's enterprise-grade infrastructure historically maintains near-perfect uptime. The Client accepts that the free tier does not include guaranteed uptime credits.

**3. Performance Standards**

- Pages shall load within **3 seconds** on a 3G mobile connection (target)
- All pages served over HTTPS with valid SSL certificate
- HTTP/2 protocol enabled for improved mobile performance
- Automatic asset compression (gzip/brotli) enabled

**4. Support & Response Time**

| Support Channel     | Availability          | Response Time  |
|--------------------|-----------------------|----------------|
| Community Forums    | 24/7                  | Best effort    |
| Documentation       | 24/7 (self-service)   | Immediate      |
| Email Support       | Business hours (US)   | 48 hours       |

**5. Data & Content Ownership**

- All website content, code, images, and data remain the exclusive property of Kyankima Women's Cooperative
- The Client may export or migrate their site at any time without restriction
- The Provider does not claim any rights over the Client's content

**6. Backup & Recovery**

- The Provider maintains deployment history, allowing rollback to previous versions
- The Client is responsible for maintaining a local backup of all website files on an external drive (recommended: monthly backup schedule)

**7. Acceptable Use**

The Client agrees to use the hosting service only for the Kyankima Women's Cooperative website as described (product catalogue, health tips, contact information). No e-commerce transactions are processed through the site.

**8. Termination**

- Either party may terminate this agreement at any time
- Upon termination, the Client retains full ownership of all content and can migrate to another provider
- The Provider will maintain the site for 30 days after account deactivation before deletion

**9. Review Schedule**

This SLA shall be reviewed quarterly by the cooperative's ICT liaison to ensure the hosting arrangement continues to meet the organisation's needs. If the cooperative outgrows the free tier, an upgrade to Netlify Pro ($19/month) or migration to Ugandan shared hosting should be evaluated.

---

**Signed:**
_________________________________
**Nalwoga Judith**, Chairperson
Kyankima Women's Cooperative

_________________________________
Date: _______________
