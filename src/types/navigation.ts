export interface MegaMenuItem {
  label: string;
  href: string;
  image?: string;
  description?: string;
}

export interface NavItem {
  label: string;
  href: string;
  megaMenu?: {
    columns: {
      title: string;
      items: MegaMenuItem[];
    }[];
    featuredImage?: string;
    featuredTitle?: string;
  };
  children?: NavItem[];
}
