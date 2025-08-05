export interface FooterLinkGroup {
  title: string;
  links: {
    text: string;
    href: string;
  }[];
}
export interface FooterProps {
  emailPlaceholder?: string;
  subscribeText?: string;
  linkGroups?: FooterLinkGroup[];
  contactInfo?: {
    address: string[];
    phones: string[];
    email: string;
  };
}