import type { PortfolioConfig } from "@/types/portfolio"

const portfolioConfig: PortfolioConfig = {
  personal: {
    name: "Dejen Gebrie",
    firstName: "Dejen",
    lastName: "Gebrie",
    title: "Senior Product Analyst",
    bio: "Bridging the gap between data, business strategy, and product innovation to deliver meaningful customer experiences and measurable business outcomes.",
    location: "United States",
    availability: "Open to new opportunities",
    currentRole: {
      title: "Senior Product Analyst",
      company: "WaFd Bank",
      startYear: 2021,
    },
  },

  skills: [
    {
      name: "Product Ownership",
      iconType: "simple",
      iconSlug: "jira",
    },
    {
      name: "Product Strategy",
      iconType: "simple",
      iconSlug: "confluence",
    },
    {
      name: "Data Analytics",
      iconType: "dashboard",
      iconSlug: "excel",
    },
    {
      name: "Customer Insights",
      iconType: "dashboard",
      iconSlug: "excel",
    },
    {
      name: "Agile Delivery",
      iconType: "simple",
      iconSlug: "jira",
    },
    {
      name: "Digital Innovation",
      iconType: "dashboard",
      iconSlug: "mendix",
    },
  ],

  experience: [
    {
      year: "2021 - Present",
      role: "Senior Product Analyst",
      company: "WaFd Bank",
      description:
        "Driving digital product initiatives across online banking, mobile banking, and digital account opening. Combining data, customer insights, and business strategy to prioritize enhancements, guide product decisions, and deliver meaningful customer experiences.",
      technologies: [],
    },
  ],

  contact: {
    email: "dj.mebratu@gmail.com",
  },

  social: [
    {
      name: "LinkedIn",
      handle: "Dejen Gebrie",
      url: "https://www.linkedin.com/in/dgebrie/",
    },
  ],

  siteMetadata: {
    title: "Dejen Gebrie | Product Strategy & Analytics",
    description:
      "Senior Product Analyst specializing in product ownership, data-driven decision-making, customer experience, and digital product innovation.",
    applicationName: "Dejen Gebrie",
    themeColor: "#ffffff",
    backgroundColor: "#ffffff",
    siteUrl: "https://dgebrie-portfolio.vercel.app",
  },
}

export function getPortfolioConfig(): PortfolioConfig {
  return portfolioConfig
}

export function getPersonalInfo() {
  return getPortfolioConfig().personal
}

export function getSkills() {
  return getPortfolioConfig().skills
}

export function getExperience() {
  return getPortfolioConfig().experience
}

export function getThoughts() {
  return getPortfolioConfig().thoughts ?? []
}

export function getContact() {
  return getPortfolioConfig().contact
}

export function getSocial() {
  return getPortfolioConfig().social
}

export function getSiteMetadata() {
  return getPortfolioConfig().siteMetadata
}
