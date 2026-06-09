// Carrier configuration for dynamic landing page content
// Each carrier has specific pain points, complaint angles, and messaging

export interface CarrierConfig {
  id: string;
  name: string;
  fullName: string;
  product: string;
  // Cancellation page
  cancelHeadline: string;
  cancelSubheadline: string;
  cancelPainPoint: string;
  // Complaint page
  complaintHeadline: string;
  complaintSubheadline: string;
  complaintPainPoint: string;
  // Customer service page
  serviceHeadline: string;
  serviceSubheadline: string;
  servicePainPoint: string;
  // Shared
  whyBad: string[];
}

export const carriers: Record<string, CarrierConfig> = {
  trustage: {
    id: "trustage",
    name: "TruStage",
    fullName: "TruStage Insurance",
    product: "Mortgage Protection",
    cancelHeadline: "Before You Cancel Your TruStage Policy — Read This First",
    cancelSubheadline: "Don't go uninsured for even one day. We'll find you better coverage in 10 minutes — then you can cancel with zero gap.",
    cancelPainPoint: "TruStage policies are sold through credit unions and often have decreasing benefits — meaning your coverage shrinks every year while your premium stays the same.",
    complaintHeadline: "TruStage Mortgage Protection: What They Don't Tell You",
    complaintSubheadline: "You're not the first homeowner to question this policy. Here's what most agents won't say out loud.",
    complaintPainPoint: "TruStage's mortgage protection is a decreasing term policy — the payout shrinks every year to match your loan balance, but your premium doesn't. Your family gets less and less protection over time.",
    serviceHeadline: "Looking for TruStage Customer Service?",
    serviceSubheadline: "We're independent advisors who help homeowners review and replace TruStage policies every day. We may be able to resolve your issue faster — and save you money.",
    servicePainPoint: "Many TruStage policyholders call us after struggling to reach their carrier. We can review your policy, explain your options, and often find you better coverage at a lower rate.",
    whyBad: [
      "Benefit decreases every year — your family gets less as time goes on",
      "Premium stays the same even as coverage shrinks",
      "Pays the bank directly, not your family",
      "No cash value or living benefits",
      "Sold through credit unions with limited comparison shopping"
    ]
  },
  sbli: {
    id: "sbli",
    name: "SBLI",
    fullName: "SBLI Life Insurance",
    product: "Life & Mortgage Protection",
    cancelHeadline: "Thinking About Canceling Your SBLI Policy?",
    cancelSubheadline: "Before you cancel, let us find you a better option — so you're never unprotected. Takes 10 minutes.",
    cancelPainPoint: "SBLI policies often come with rate increases that catch policyholders off guard. Many homeowners find they're overpaying for coverage that doesn't match what they were promised.",
    complaintHeadline: "SBLI Life Insurance: Getting the Runaround?",
    complaintSubheadline: "If you're frustrated with SBLI, you're not alone. Here's what independent advisors see every day.",
    complaintPainPoint: "SBLI policyholders frequently report difficulty with claims processing and unexpected premium increases. As an independent brokerage, we work with 30+ carriers and can show you what real protection looks like.",
    serviceHeadline: "Can't Reach SBLI Customer Service?",
    serviceSubheadline: "We're independent advisors who help SBLI policyholders review their coverage every day. Tell us your issue — we may be able to help right now.",
    servicePainPoint: "If you're having trouble reaching SBLI or understanding your policy, we can review your coverage and explain exactly what you have — and whether it's actually protecting your family.",
    whyBad: [
      "Unexpected premium increases after the first few years",
      "Complex underwriting that can delay or deny claims",
      "Limited flexibility to adjust coverage as your needs change",
      "No living benefits on standard term policies",
      "Customer service wait times reported as excessive"
    ]
  },
  "american-amicable": {
    id: "american-amicable",
    name: "American Amicable",
    fullName: "American Amicable Insurance",
    product: "Mortgage Protection",
    cancelHeadline: "Canceling Your American Amicable Policy? Don't Leave a Gap.",
    cancelSubheadline: "We help homeowners switch from American Amicable to better coverage every day. Let us find your replacement before you cancel.",
    cancelPainPoint: "American Amicable relies heavily on direct mail to sell policies. Many homeowners sign up without fully understanding the terms — and then struggle when they need to make changes.",
    complaintHeadline: "American Amicable Mortgage Protection: The Truth",
    complaintSubheadline: "If you got a letter in the mail and signed up, you may not have gotten the full picture. Here's what you need to know.",
    complaintPainPoint: "American Amicable's direct mail campaigns are designed to look like official government notices. The policies themselves often have graded benefits — meaning if you die in the first two years, your family may not get the full payout.",
    serviceHeadline: "Need Help With Your American Amicable Policy?",
    serviceSubheadline: "We're independent advisors who specialize in reviewing and replacing American Amicable policies. We can help you understand what you have.",
    servicePainPoint: "American Amicable policyholders often call us confused about their graded benefit structure or frustrated with the claims process. We can review your policy in 10 minutes and show you your options.",
    whyBad: [
      "Graded death benefit — full payout may not apply for first 2 years",
      "Sold via direct mail designed to look like official notices",
      "Higher premiums than comparable independent market options",
      "Limited carrier options — you only see their products",
      "Difficult to reach for policy changes or cancellations"
    ]
  },
  foresters: {
    id: "foresters",
    name: "Foresters",
    fullName: "Foresters Financial",
    product: "PlanRight / Mortgage Protection",
    cancelHeadline: "Canceling Your Foresters Policy? Here's What to Do First.",
    cancelSubheadline: "Don't leave your family unprotected. We'll find you a better policy in 10 minutes — then you can cancel cleanly.",
    cancelPainPoint: "Foresters' PlanRight and mortgage protection products are often sold door-to-door or through direct mail. Many policyholders find the premiums are higher than what they'd get through an independent broker.",
    complaintHeadline: "Foresters Financial: What Policyholders Are Saying",
    complaintSubheadline: "Foresters has a significant complaint volume. If you're questioning your policy, here's what independent advisors know.",
    complaintPainPoint: "Foresters Financial has accumulated substantial BBB complaints related to billing, claims, and customer service. As an independent brokerage with access to 30+ carriers, we can show you what better coverage looks like.",
    serviceHeadline: "Looking for Foresters Financial Customer Service?",
    serviceSubheadline: "We're independent advisors who help Foresters policyholders review their coverage. We may be able to resolve your issue faster.",
    servicePainPoint: "Many Foresters policyholders contact us after struggling to get answers from their carrier. We can review your policy, explain your options, and often find you equivalent or better coverage at a lower premium.",
    whyBad: [
      "Higher premiums than comparable independent market options",
      "Significant BBB complaint volume for billing and claims",
      "Complex product structure that's hard to understand",
      "Limited flexibility compared to term life alternatives",
      "Sold through captive agents who can't compare other carriers"
    ]
  },
  "globe-life": {
    id: "globe-life",
    name: "Globe Life",
    fullName: "Globe Life Insurance",
    product: "Mortgage Protection",
    cancelHeadline: "Canceling Globe Life? Don't Go Unprotected.",
    cancelSubheadline: "Globe Life's mortgage protection has real limitations. Let us find you better coverage before you cancel — takes 10 minutes.",
    cancelPainPoint: "Globe Life's mortgage protection policies are known for low initial premiums that increase significantly over time. Many policyholders are shocked when their rates jump after the first few years.",
    complaintHeadline: "Globe Life Mortgage Protection: The Fine Print",
    complaintSubheadline: "Globe Life's ads make it look simple. The reality is more complicated. Here's what policyholders find out too late.",
    complaintPainPoint: "Globe Life's mortgage protection policies often have premium increases built in after the introductory period. The benefit also decreases over time, meaning your family gets less protection as your mortgage ages.",
    serviceHeadline: "Globe Life Customer Service — We Can Help",
    serviceSubheadline: "We're independent advisors who help Globe Life policyholders understand and replace their coverage every day.",
    servicePainPoint: "Globe Life policyholders frequently contact us about premium increases and confusing benefit structures. We can review your policy and show you what independent market options look like.",
    whyBad: [
      "Premiums increase significantly after the introductory period",
      "Benefit decreases over time as mortgage balance drops",
      "Pays the bank, not your family",
      "Heavily marketed via TV and mail — not always best value",
      "Limited coverage amounts compared to term life alternatives"
    ]
  },
  "mortgage-protection-center": {
    id: "mortgage-protection-center",
    name: "Mortgage Protection Center",
    fullName: "Mortgage Protection Center",
    product: "Mortgage Protection",
    cancelHeadline: "Canceling Mortgage Protection Center? Read This First.",
    cancelSubheadline: "Before you cancel, make sure you have something better in place. We'll find it for you in 10 minutes.",
    cancelPainPoint: "Mortgage Protection Center uses aggressive direct mail campaigns that many homeowners find confusing or misleading. If you're looking to cancel, you're not alone — and we can help you find better coverage.",
    complaintHeadline: "Mortgage Protection Center: Is It Legit?",
    complaintSubheadline: "If you got a letter from Mortgage Protection Center and you're not sure what you signed up for, here's what you need to know.",
    complaintPainPoint: "Mortgage Protection Center's direct mail is designed to look like official government correspondence. Many homeowners sign up without realizing they're purchasing a private insurance product with significant limitations.",
    serviceHeadline: "Mortgage Protection Center — Need Help?",
    serviceSubheadline: "We're independent advisors who help homeowners understand and replace Mortgage Protection Center policies every day.",
    servicePainPoint: "Many homeowners contact us confused about what they actually purchased from Mortgage Protection Center. We can review your policy, explain exactly what you have, and show you better alternatives.",
    whyBad: [
      "Direct mail designed to look like official government notices",
      "Policies often have graded or limited benefits",
      "High complaint volume about misleading marketing",
      "Difficult to cancel or get policy information",
      "Better options available through independent brokers"
    ]
  }
};

export const defaultCarrier: CarrierConfig = {
  id: "generic",
  name: "Your Current Provider",
  fullName: "Your Current Insurance Provider",
  product: "Mortgage Protection",
  cancelHeadline: "Before You Cancel Your Mortgage Protection Policy — Read This",
  cancelSubheadline: "Don't leave your family unprotected for even one day. We'll find you better coverage in 10 minutes — then you can cancel cleanly.",
  cancelPainPoint: "Most mortgage protection policies sold through direct mail or credit unions have significant limitations that policyholders don't discover until it's too late.",
  complaintHeadline: "Questioning Your Mortgage Protection Policy?",
  complaintSubheadline: "You're not the first homeowner to wonder if they got a fair deal. Here's what independent advisors see every day.",
  complaintPainPoint: "Most direct-mail mortgage protection policies are designed to protect the bank — not your family. The benefit decreases over time while your premium stays the same.",
  serviceHeadline: "Need Help With Your Mortgage Protection Policy?",
  serviceSubheadline: "We're independent advisors who help homeowners review and replace mortgage protection policies every day. We can help.",
  servicePainPoint: "As an independent brokerage working with 30+ carriers, we can review your current policy and show you what better coverage looks like — often at a lower premium.",
  whyBad: [
    "Benefit decreases every year — your family gets less as time goes on",
    "Pays the bank directly, not your family",
    "Premiums often increase after the introductory period",
    "Graded benefits may delay full payout for 2+ years",
    "Sold through captive agents who can't compare other carriers"
  ]
};

export function getCarrier(slug?: string): CarrierConfig {
  if (!slug) return defaultCarrier;
  return carriers[slug.toLowerCase()] || defaultCarrier;
}
