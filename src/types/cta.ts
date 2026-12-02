export interface FinalCtaContactData {
  websiteLabel: string;
  websiteHref: string;
  phoneLabel: string;
  phoneHref: string;
  whatsappHref: string;
}

export interface FinalCtaData {
  badge: string;
  headingLineOne: string;
  headingLineTwo: string;
  headingHighlight: string;
  contact: FinalCtaContactData;
  buttons: {
    requestDemoLabel: string;
    requestDemoHref: string;
    whatsappLabel: string;
    loginLabel: string;
    loginHref: string;
  };
}
