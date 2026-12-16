import { headerLinks, menuLinks } from './sectionLinks'

export interface FooterLink {
  label: string
  href: string
  isExternal?: boolean
}

export interface FooterLinkGroup {
  heading: string
  links: FooterLink[]
}

export const footerLinkGroups: FooterLinkGroup[] = [
  {
    heading: 'Quick Navigation',
    links: [...headerLinks, ...menuLinks],
  },
  {
    heading: 'Resources',
    links: [
      { label: 'Download CV', href: '/Abdur_Rahim_Sujon_CV.pdf', isExternal: true },
      { label: 'Source Code', href: 'https://github.com/abdursujon/sujons.com', isExternal: false },
      { label: 'Values', href: '#values' },
      { label: 'Contact', href: '#contact' },
    ],
  },
]