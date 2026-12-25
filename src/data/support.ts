export type SupportSlug = "terms-of-service" | "privacy-policy" | "refund-policy";

export interface SupportBlock {
  type: string;
  text?: string;
  isDisplay?: boolean;
  fontSize?: string;
  items?: string[];
}

export interface SupportPageData {
  slug: SupportSlug;
  title: string;
  heroImage: string;
  blocks: SupportBlock[];
}

export const SUPPORT_PAGES: Record<SupportSlug, SupportPageData> = {
  "terms-of-service": {
    "slug": "terms-of-service",
    "title": "TERMS OF SERVICE",
    "heroImage": "/images/LCCMMGLq0ltGKumFa9u0MHb5o.jpg",
    "blocks": [
      {
        "type": "p",
        "text": "Welcome to Power Gym! By accessing or using our website, and the services provided by Power Gym, you agree to comply with and be bound by the following Terms of Service. Please read these terms carefully before using our services.",
        "isDisplay": false,
        "fontSize": "16px"
      },
      {
        "type": "p",
        "text": "By using our website and services, you agree to these Terms of Service and our Privacy Policy. If you do not agree to these terms, please do not use our website or services.",
        "isDisplay": false,
        "fontSize": "16px"
      },
      {
        "type": "p",
        "text": "We reserve the right to modify these Terms of Service at any time. We will notify you of any changes by posting the new Terms of Service on this page and updating the effective date. Your continued use of our services after such changes constitutes your acceptance of the new terms.",
        "isDisplay": false,
        "fontSize": "16px"
      },
      {
        "type": "p",
        "text": "You agree to use our website and services only for lawful purposes and in accordance with these Terms of Service. You agree not to:",
        "isDisplay": false,
        "fontSize": "16px"
      },
      {
        "type": "list",
        "items": [
          "Use our services in any way that violates any applicable local, state, national, or international law or regulation."
        ]
      },
      {
        "type": "list",
        "items": [
          "Engage in any conduct that restricts or inhibits anyone’s use or enjoyment of our services."
        ]
      },
      {
        "type": "list",
        "items": [
          "Use any robot, spider, or other automatic device, process, or means to access our website for any purpose."
        ]
      },
      {
        "type": "list",
        "items": [
          "Introduce any viruses, trojan horses, worms, logic bombs, or other material that is malicious or technologically harmful."
        ]
      },
      {
        "type": "p",
        "text": "To access certain features of our services, you may be required to register for an account. You agree to provide accurate, current, and complete information during the registration process and to update such information as necessary. You are responsible for maintaining the confidentiality of your account information and for all activities that occur under your account.",
        "isDisplay": false,
        "fontSize": "16px"
      },
      {
        "type": "p",
        "text": "Certain services offered on our website may be subject to fees. You agree to pay all applicable fees and charges in accordance with the billing terms in effect at the time a fee or charge is due and payable. We reserve the right to change our prices at any time.",
        "isDisplay": false,
        "fontSize": "16px"
      },
      {
        "type": "p",
        "text": "Please refer to our Refund Policy for information on cancellations and refunds.",
        "isDisplay": false,
        "fontSize": "16px"
      },
      {
        "type": "p",
        "text": "The content on our website, including text, graphics, logos, images, and software, is the property of Power Gym or its licensors and is protected by intellectual property laws. You may not reproduce, distribute, modify, create derivative works of, publicly display, publicly perform, republish, download, store, or transmit any of the material on our website without the prior written consent of Power Gym.",
        "isDisplay": false,
        "fontSize": "16px"
      },
      {
        "type": "p",
        "text": "Our services are provided on an \"as is\" and \"as available\" basis. Power Gym makes no representations or warranties of any kind, express or implied, as to the operation of our services or the information, content, or materials included therein. To the full extent permissible by applicable law, Power Gym disclaims all warranties, express or implied, including, but not limited to, implied warranties of merchantability and fitness for a particular purpose.",
        "isDisplay": false,
        "fontSize": "16px"
      },
      {
        "type": "p",
        "text": "In no event shall Power Gym, its directors, officers, employees, or agents be liable for any direct, indirect, incidental, special, or consequential damages arising out of or in any way connected with the use of our services, whether based on contract, tort, strict liability, or otherwise, even if advised of the possibility of any such damages.",
        "isDisplay": false,
        "fontSize": "16px"
      },
      {
        "type": "p",
        "text": "You agree to indemnify, defend, and hold harmless Power Gym, its officers, directors, employees, and agents, from and against any and all claims, liabilities, damages, losses, costs, expenses, or fees (including reasonable attorneys' fees) arising from your use of our services or your violation of these Terms of Service.",
        "isDisplay": false,
        "fontSize": "16px"
      },
      {
        "type": "p",
        "text": "These Terms of Service and any disputes arising out of or related to the use of our services shall be governed by and construed in accordance with the laws of [Your State/Country], without regard to its conflict of law principles.",
        "isDisplay": false,
        "fontSize": "16px"
      },
      {
        "type": "p",
        "text": "If you have any questions about these Terms of Service, please contact us:",
        "isDisplay": false,
        "fontSize": "16px"
      },
      {
        "type": "list",
        "items": [
          "Instagram: @powergym.sa",
          "Phone / WhatsApp: +966 54 447 7777",
          "Address: 123 Main Street, Cityville, Stateville, ZIP Code"
        ]
      },
      {
        "type": "p",
        "text": "Thank you for using Power Gym!",
        "isDisplay": false,
        "fontSize": "16px"
      }
    ]
  },
  "privacy-policy": {
    "slug": "privacy-policy",
    "title": "PRIVACY POLICY",
    "heroImage": "/images/W1L5fI4RpqurtydbmGY5crv0ItM.jpg",
    "blocks": [
      {
        "type": "p",
        "text": "At Power Gym, we are committed to protecting your privacy and ensuring that your personal information is handled in a safe and responsible manner. This Privacy Policy outlines how we collect, use, and protect your information when you visit our website, and use our services.",
        "isDisplay": false,
        "fontSize": "16px"
      },
      {
        "type": "p",
        "text": "We collect various types of information in connection with the services we provide, including:",
        "isDisplay": false,
        "fontSize": "16px"
      },
      {
        "type": "list",
        "items": [
          "Personal Information: Name, email address, phone number, billing address, and shipping address."
        ]
      },
      {
        "type": "list",
        "items": [
          "Payment Information: Credit card details and other payment information."
        ]
      },
      {
        "type": "list",
        "items": [
          "Usage Information: Information about how you use our website, such as IP address, browser type, pages visited, and time spent on the site."
        ]
      },
      {
        "type": "list",
        "items": [
          "Cookies and Tracking Technologies: Information collected through cookies and similar technologies to improve your browsing experience."
        ]
      },
      {
        "type": "p",
        "text": "We use the information we collect for the following purposes:",
        "isDisplay": false,
        "fontSize": "16px"
      },
      {
        "type": "list",
        "items": [
          "To Provide and Improve Our Services: To process transactions, manage your account, and provide customer support."
        ]
      },
      {
        "type": "list",
        "items": [
          "Marketing and Communications: To send you promotional materials, newsletters, and other communications that may be of interest to you."
        ]
      },
      {
        "type": "list",
        "items": [
          "Analytics and Research: To analyze usage patterns and improve our website and services."
        ]
      },
      {
        "type": "list",
        "items": [
          "Compliance and Legal Obligations: To comply with legal obligations and protect our rights and interests."
        ]
      },
      {
        "type": "p",
        "text": "We do not sell, trade, or otherwise transfer your personal information to outside parties, except as described below:",
        "isDisplay": false,
        "fontSize": "16px"
      },
      {
        "type": "list",
        "items": [
          "Service Providers: We may share your information with third-party service providers who assist us in operating our website, conducting our business, or serving our users."
        ]
      },
      {
        "type": "list",
        "items": [
          "Legal Requirements: We may disclose your information if required to do so by law or in response to valid requests by public authorities."
        ]
      },
      {
        "type": "p",
        "text": "We implement a variety of security measures to protect your personal information from unauthorized access, use, or disclosure. However, no method of transmission over the internet or electronic storage is 100% secure, and we cannot guarantee absolute security.",
        "isDisplay": false,
        "fontSize": "16px"
      },
      {
        "type": "p",
        "text": "You have certain rights regarding your personal information, including:",
        "isDisplay": false,
        "fontSize": "16px"
      },
      {
        "type": "list",
        "items": [
          "Access and Correction: You can request access to your personal information and correct any inaccuracies."
        ]
      },
      {
        "type": "list",
        "items": [
          "Deletion: You can request the deletion of your personal information, subject to certain legal obligations."
        ]
      },
      {
        "type": "list",
        "items": [
          "Opt-Out: You can opt-out of receiving marketing communications from us at any time by following the unsubscribe instructions provided in those communications."
        ]
      },
      {
        "type": "p",
        "text": "We use cookies and similar tracking technologies to enhance your browsing experience and gather information about how you use our website. You can set your browser to refuse cookies, but some features of our site may not function properly without them.",
        "isDisplay": false,
        "fontSize": "16px"
      },
      {
        "type": "p",
        "text": "Our website and services are not directed to individuals under the age of 13. We do not knowingly collect personal information from children under 13. If we become aware that we have collected personal information from a child under 13, we will take steps to delete such information.",
        "isDisplay": false,
        "fontSize": "16px"
      },
      {
        "type": "p",
        "text": "We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the effective date. You are advised to review this Privacy Policy periodically for any changes.",
        "isDisplay": false,
        "fontSize": "16px"
      },
      {
        "type": "p",
        "text": "If you have any questions or concerns about this Privacy Policy, please contact us:",
        "isDisplay": false,
        "fontSize": "16px"
      },
      {
        "type": "list",
        "items": [
          "Instagram: @powergym.sa",
          "Phone / WhatsApp: +966 54 447 7777",
          "Address: 123 Main Street, Cityville, Stateville, ZIP Code"
        ]
      },
      {
        "type": "p",
        "text": "Thank you for trusting Power Gym with your personal information.",
        "isDisplay": false,
        "fontSize": "16px"
      }
    ]
  },
  "refund-policy": {
    "slug": "refund-policy",
    "title": "REFUND POLICY",
    "heroImage": "/images/1sh79MINUSAwLetWnCEDJw2Ukk.jpg",
    "blocks": [
      {
        "type": "p",
        "text": "At Power Gym, we are committed to providing you with the best possible experience. If you are not satisfied with your purchase, our Refund Policy outlines the conditions under which you may request a refund.",
        "isDisplay": false,
        "fontSize": "16px"
      },
      {
        "type": "list",
        "items": [
          "Memberships and Subscriptions: Refunds for memberships and subscriptions are only available within the first 14 days of purchase. After this period, no refunds will be issued."
        ]
      },
      {
        "type": "list",
        "items": [
          "Classes and Training Sessions: Refunds for individual classes or training sessions must be requested at least 24 hours before the scheduled session. Late cancellations or no-shows will not be refunded."
        ]
      },
      {
        "type": "list",
        "items": [
          "Products: Physical products such as supplements, apparel, and equipment can be returned for a refund within 30 days of purchase, provided they are unused and in their original packaging."
        ]
      },
      {
        "type": "p",
        "text": "To request a refund, please follow these steps:",
        "isDisplay": false,
        "fontSize": "16px"
      },
      {
        "type": "list",
        "items": [
          "Contact Us: Reach our support team via WhatsApp at +966 54 447 7777 with your order details and reason for the refund request."
        ]
      },
      {
        "type": "list",
        "items": [
          "Approval Process: Our team will review your request and respond within 5 business days. If approved, we will initiate the refund process."
        ]
      },
      {
        "type": "list",
        "items": [
          "Memberships and Subscriptions: Approved refunds for memberships and subscriptions will be processed within 7 business days. The refund will be issued to the original payment method."
        ]
      },
      {
        "type": "list",
        "items": [
          "Classes and Training Sessions: Refunds for classes and training sessions will be processed within 5 business days of approval. The refund will be issued to the original payment method."
        ]
      },
      {
        "type": "list",
        "items": [
          "Products: Once the returned product is received and inspected, we will process your refund within 10 business days. The refund will be issued to the original payment method."
        ]
      },
      {
        "type": "list",
        "items": [
          "Gift cards",
          "Downloadable software products",
          "Any items purchased on sale or with a discount"
        ]
      },
      {
        "type": "p",
        "text": "If you have any questions about our Refund Policy, please contact us:",
        "isDisplay": false,
        "fontSize": "16px"
      },
      {
        "type": "list",
        "items": [
          "Instagram: @powergym.sa",
          "Phone / WhatsApp: +966 54 447 7777",
          "Address: 123 Main Street, Cityville, Stateville, ZIP Code"
        ]
      },
      {
        "type": "p",
        "text": "We value your satisfaction and appreciate your understanding of our refund policy. Thank you for choosing Power Gym",
        "isDisplay": false,
        "fontSize": "16px"
      }
    ]
  }
};
