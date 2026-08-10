export type TermsSection = {
    title: string;
    paragraphs: string[];
    bullets?: string[];
  };
  
  export type TermsContent = {
    title: string;
    lastUpdated: string;
    intro: string;
    sections: TermsSection[];
    contactTitle: string;
    contactText: string;
  };
  
  export const termsContent: TermsContent = {
    title: "Terms of Service",
  
    lastUpdated: "Last updated: August 2026",
  
    intro:
      "These Terms of Service govern your use of the MegaClick website and the services, forms, surveys and other features that are currently made available by MegaClick. By using MegaClick or submitting information through the website, you acknowledge that you have read and understood these Terms and agree to be bound by them to the extent permitted by applicable law.",
  
    sections: [
      {
        title: "1. About MegaClick",
        paragraphs: [
          "MegaClick is a platform under development intended to provide interactive experiences, games, surveys and related tools.",
          "The website and its features may change as development continues. Some features described on the website may be planned, experimental, unavailable, limited, discontinued or available only in certain countries, regions, devices, languages or configurations.",
        ],
      },
  
      {
        title: "2. Acceptance of These Terms",
        paragraphs: [
          "By accessing or using the MegaClick website, you agree to these Terms of Service and to the Privacy Policy and Cookies Policy that apply to the relevant use of the website.",
          "If you do not agree with these Terms, you should not use the services or submit information through the website.",
          "Where applicable law requires a separate or more specific form of consent, MegaClick may request that consent separately.",
        ],
      },
  
      {
        title: "3. Eligibility and Age Requirements",
        paragraphs: [
          "You may use MegaClick only if you are legally permitted to do so under the laws applicable to you.",
          "Certain features or services may have additional age requirements. MegaClick may restrict access to a feature where age, legal capacity or other eligibility requirements apply.",
          "If you are a parent or legal guardian and believe that a minor has provided personal information to MegaClick in circumstances where this was not permitted, please contact us.",
        ],
      },
  
      {
        title: "4. Website and Service Availability",
        paragraphs: [
          "MegaClick does not guarantee that the website or any particular feature will always be available, uninterrupted, secure, error-free or compatible with every device, browser, operating system or network.",
          "Services may be modified, suspended, restricted or discontinued at any time, including for technical, operational, financial, legal, security or business reasons.",
          "Availability may vary according to country, region, language, device, infrastructure, third-party services and other circumstances.",
        ],
      },
  
      {
        title: "5. Features Described on the Website",
        paragraphs: [
          "Descriptions, illustrations, demonstrations and references to features on the MegaClick website describe the current or intended direction of the platform and do not constitute a promise that a particular feature will be launched, remain available or be offered free of charge.",
          "This includes, without limitation, AI-powered tools, interactive games, QR-code participation, IVR or phone participation, multilingual functionality, document processing, media features, real-time features and other capabilities that may be displayed on the website.",
          "Features may depend on third-party providers, infrastructure, costs, technical feasibility, legal requirements and other factors.",
        ],
      },
  
      {
        title: "6. Surveys and Feedback",
        paragraphs: [
          "MegaClick may invite visitors to participate in surveys relating to the website, planned features, demonstrations, pricing or user preferences.",
          "Participation in a survey is voluntary unless otherwise stated.",
          "Survey responses may be used to understand user needs, improve the platform, evaluate potential features and guide development decisions.",
          "Submitting feedback does not guarantee that MegaClick will implement any particular suggestion, feature, price, service or change.",
        ],
      },
  
      {
        title: "7. Email Addresses and Communications",
        paragraphs: [
          "MegaClick may ask for an email address when a visitor joins a waiting list, requests an update, participates in a survey or uses another feature that requires an email address.",
          "An email address may be used to provide requested updates, communicate about the relevant service or survey, administer the waiting list and perform other purposes described in the Privacy Policy.",
          "Where applicable, marketing or promotional communications will be subject to the consent and legal requirements applicable to the recipient.",
          "You may be able to unsubscribe from optional communications through the mechanism provided in the relevant message.",
        ],
      },
  
      {
        title: "8. Information You Submit",
        paragraphs: [
          "You are responsible for ensuring that information you submit through MegaClick is accurate to the best of your knowledge and that you have the right to provide it.",
          "Do not submit passwords, payment card information, government identification numbers, highly sensitive personal information or other confidential information unless MegaClick expressly requests it through an appropriate secure mechanism.",
          "Information submitted through forms and surveys may be processed in accordance with the Privacy Policy.",
        ],
      },
  
      {
        title: "9. User Conduct",
        paragraphs: [
          "You must not use MegaClick in a way that violates applicable law, infringes the rights of others, interferes with the operation of the website or attempts to gain unauthorized access to systems or data.",
        ],
        bullets: [
          "Do not attempt to bypass security, access controls or technical restrictions.",
          "Do not interfere with or disrupt the website, servers, networks or related services.",
          "Do not use automated systems to abuse forms, surveys, waiting lists or other functionality.",
          "Do not submit malicious code, harmful files or content intended to compromise systems.",
          "Do not impersonate another person or falsely represent your relationship with MegaClick.",
          "Do not use the website for unlawful, fraudulent or abusive purposes.",
        ],
      },
  
      {
        title: "10. Intellectual Property",
        paragraphs: [
          "Unless otherwise stated, the MegaClick website, including its software, design, branding, logos, text, graphics, interfaces and other materials, is owned by or licensed to MegaClick and may be protected by applicable intellectual property laws.",
          "These Terms do not transfer ownership of MegaClick intellectual property to you.",
          "You may not copy, reproduce, modify, distribute, sell, license or create derivative works from MegaClick materials except where permitted by law or expressly authorized by MegaClick.",
        ],
      },
  
      {
        title: "11. Feedback and Suggestions",
        paragraphs: [
          "If you voluntarily provide suggestions, ideas, comments or other feedback regarding MegaClick, you agree that MegaClick may use that feedback to improve or develop the platform without creating an obligation to compensate you, unless applicable law provides otherwise.",
          "This does not transfer ownership of your personal information or override rights granted to you under applicable privacy or intellectual property laws.",
        ],
      },
  
      {
        title: "12. Third-Party Services",
        paragraphs: [
          "MegaClick may rely on third-party services and technologies to operate, analyze, secure, host, communicate through or otherwise support the website.",
          "Third-party services may include analytics providers, hosting providers, infrastructure providers, email services, AI services and other vendors.",
          "Third-party services may have their own terms and privacy policies. MegaClick does not control the independent operation of third-party services.",
        ],
      },
  
      {
        title: "13. Cookies and Similar Technologies",
        paragraphs: [
          "MegaClick may use cookies and similar technologies for purposes such as essential website functionality, preferences, security, analytics and other purposes described in the Cookies Policy.",
          "Where applicable law requires consent before non-essential cookies or similar technologies are used, MegaClick will request consent through its consent mechanism.",
          "You can manage available cookie choices through the consent controls provided by the website.",
        ],
      },
  
      {
        title: "14. Privacy",
        paragraphs: [
          "MegaClick processes personal information in accordance with its Privacy Policy and applicable privacy laws.",
          "The Privacy Policy explains, among other things, what information may be collected, why it may be processed, how it may be retained, relevant recipients or service providers, applicable rights and how to contact MegaClick about privacy matters.",
          "Nothing in these Terms is intended to reduce or remove rights that cannot lawfully be excluded under applicable data protection or consumer protection laws.",
        ],
      },
  
      {
        title: "15. Analytics and Measurement",
        paragraphs: [
          "MegaClick may use analytics and measurement technologies to understand how visitors interact with the website, measure performance, identify problems and improve the user experience.",
          "The technologies used and the information collected may change as the platform develops.",
          "Where consent is legally required, applicable non-essential analytics technologies will be activated only after the required consent has been obtained.",
          "Further information about analytics and related technologies is provided in the Privacy Policy and Cookies Policy.",
        ],
      },
  
      {
        title: "16. Security",
        paragraphs: [
          "MegaClick takes reasonable measures appropriate to the nature of the information and services to help protect information and systems against unauthorized access, alteration, disclosure or destruction.",
          "No website, network, storage system or transmission over the Internet can be guaranteed to be completely secure.",
          "You are responsible for using appropriate security practices on your own devices and accounts.",
        ],
      },
  
      {
        title: "17. Disclaimers",
        paragraphs: [
          "To the maximum extent permitted by applicable law, MegaClick is provided on an 'as available' and 'as is' basis.",
          "MegaClick does not guarantee that the website or services will meet every user's requirements, operate without interruption, remain unchanged or be available in every location.",
          "Nothing in these Terms excludes a warranty, right or protection that cannot legally be excluded or limited under the laws applicable to you.",
        ],
      },
  
      {
        title: "18. Limitation of Liability",
        paragraphs: [
          "To the maximum extent permitted by applicable law, MegaClick and its operators, owners, contributors and service providers will not be liable for indirect, incidental, special, consequential or similar losses arising from or relating to your use of, or inability to use, the website or services.",
          "This may include loss of data, loss of profits, loss of business opportunities, interruption of service or reliance on information displayed on the website.",
          "Nothing in these Terms excludes or limits liability where such exclusion or limitation is prohibited by applicable law, including liability that cannot legally be excluded for certain forms of harm or misconduct.",
        ],
      },
  
      {
        title: "19. Changes to the Website and Services",
        paragraphs: [
          "MegaClick may add, remove, modify, limit or discontinue features at any time.",
          "The platform is under development and decisions regarding features may depend on technical feasibility, third-party availability, operating costs, user demand, legal requirements, security considerations and other factors.",
          "A feature appearing on the website does not create an obligation to launch or maintain that feature.",
        ],
      },
  
      {
        title: "20. Changes to These Terms",
        paragraphs: [
          "MegaClick may update these Terms from time to time to reflect changes to the website, services, legal requirements or business practices.",
          "The updated version will be posted on the relevant legal page and will include an updated date where appropriate.",
          "Where applicable law requires additional notice or consent for a material change, MegaClick will provide that notice or obtain that consent as required.",
        ],
      },
  
      {
        title: "21. Suspension or Termination",
        paragraphs: [
          "MegaClick may restrict, suspend or terminate access to the website or a particular feature where reasonably necessary for security, legal compliance, prevention of abuse, technical reasons or other legitimate operational purposes.",
          "Where appropriate and legally required, MegaClick may provide notice or an opportunity to resolve an issue before restricting access.",
        ],
      },
  
      {
        title: "22. Applicable Law and Jurisdiction",
        paragraphs: [
          "These Terms are intended to be interpreted consistently with mandatory laws that apply to the user.",
          "Where permitted by applicable law, disputes relating to MegaClick or these Terms may be subject to the laws and courts of the jurisdiction in which MegaClick is legally established.",
          "Nothing in this section is intended to deprive a consumer of mandatory rights or protections available under the laws of the consumer's country or place of residence.",
        ],
      },
  
      {
        title: "23. Consumer and Mandatory Legal Rights",
        paragraphs: [
          "Nothing in these Terms is intended to exclude, restrict or waive any right or protection that applicable law does not allow MegaClick to exclude, restrict or waive.",
          "If a provision of these Terms conflicts with a mandatory legal requirement, the mandatory requirement will apply to the extent of the conflict.",
        ],
      },
  
      {
        title: "24. Severability",
        paragraphs: [
          "If any provision of these Terms is found to be invalid, unlawful or unenforceable, that provision will be interpreted or limited to the minimum extent necessary, and the remaining provisions will continue to apply to the extent permitted by law.",
        ],
      },
  
      {
        title: "25. No Waiver",
        paragraphs: [
          "A failure or delay by MegaClick to exercise a right or remedy under these Terms does not constitute a waiver of that right or remedy.",
        ],
      },
  
      {
        title: "26. Entire Agreement",
        paragraphs: [
          "These Terms, together with the Privacy Policy, Cookies Policy and any additional terms expressly presented for a particular feature or service, constitute the applicable agreement concerning your use of the relevant MegaClick services, subject to mandatory rights and protections under applicable law.",
        ],
      },
  
      {
        title: "27. Contact",
        paragraphs: [
          "If you have questions about these Terms or the MegaClick website, you may contact MegaClick using the contact information published on the website.",
          "For privacy-specific requests or questions concerning personal information, please refer to the contact information provided in the Privacy Policy.",
        ],
      },
    ],
  
    contactTitle: "Questions about these Terms?",
  
    contactText:
      "If you have questions about these Terms of Service, please contact MegaClick through the contact information provided on the website.",
  };
  
  export default termsContent;