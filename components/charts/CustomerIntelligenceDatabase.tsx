'use client'

import { useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'

interface CustomerData {
  // Customer Information
  customerName: string
  typeOfBusiness: string
  primaryApplicationSegment: string
  facilityType: string
  numberOfProcessingLines: string
  geographicPresence: string
  // Contact Details
  keyContactPerson: string
  designation: string
  emailAddress: string
  phoneNumber: string
  linkedInProfile: string
  websiteUrl: string
  // Procurement & Purchase Metrics (Proposition 2+)
  annualEquipmentBudget?: string
  typicalEquipmentPurchased?: string
  averageProcurementLeadTime?: string
  replacementCycle?: string
  // Digital & Technology Adoption Metrics (Proposition 3)
  levelOfAutomation?: string
  percentageWithPLCSCADA?: string
  dataIntegrationScore?: string
  predictiveMaintenanceAdoption?: string
  cybersecurityReadiness?: string
  // Future Demand & Expansion Metrics (Proposition 3)
  plannedCapacityExpansion?: string
  expectedNewMachineryPurchases?: string
  newFacilityPlanned?: string
  longTermOpportunityScore?: string
  // CMI Insights (Proposition 3)
  customerBenchmarking?: string
  additionalComments?: string
}

// Sample data - Global Food Sterilization and Pasteurization Equipment Market
const sampleCustomerData: CustomerData[] = [
  {
    customerName: 'Nestlé India Ltd.',
    typeOfBusiness: 'Food Processor',
    primaryApplicationSegment: 'Dairy, Beverages',
    facilityType: 'Processing Plant, Manufacturing Unit',
    numberOfProcessingLines: '15',
    geographicPresence: 'Export Oriented',
    keyContactPerson: 'Suresh Narayanan',
    designation: 'Chairman & Managing Director',
    emailAddress: 's.narayanan@nestle.in',
    phoneNumber: '+91 124 3981 000',
    linkedInProfile: 'linkedin.com/in/sureshnarayanan',
    websiteUrl: 'www.nestle.in',
    annualEquipmentBudget: '$8-10 Million',
    typicalEquipmentPurchased: 'UHT Systems, Pasteurizers, Aseptic Fillers',
    averageProcurementLeadTime: '24-32 weeks',
    replacementCycle: '10-12 years',
    levelOfAutomation: 'Fully Automatic',
    percentageWithPLCSCADA: '95%',
    dataIntegrationScore: '9',
    predictiveMaintenanceAdoption: 'High',
    cybersecurityReadiness: 'Advanced',
    plannedCapacityExpansion: '20-25%',
    expectedNewMachineryPurchases: '5-7 major units',
    newFacilityPlanned: 'Yes',
    longTermOpportunityScore: '9',
    customerBenchmarking: 'Strategic Tier 1 Customer',
    additionalComments: 'Major dairy & beverage player, strong focus on automation'
  },
  {
    customerName: 'Amul (GCMMF)',
    typeOfBusiness: 'Dairy Processor',
    primaryApplicationSegment: 'Dairy, Juices',
    facilityType: 'Processing Plant, Cold Storage',
    numberOfProcessingLines: '22',
    geographicPresence: 'Export Oriented',
    keyContactPerson: 'Jayen Mehta',
    designation: 'Managing Director',
    emailAddress: 'j.mehta@amul.coop',
    phoneNumber: '+91 2692 258506',
    linkedInProfile: 'linkedin.com/in/jayenmehta',
    websiteUrl: 'www.amul.com',
    annualEquipmentBudget: '$12-15 Million',
    typicalEquipmentPurchased: 'Pasteurizers, UHT Systems, Homogenizers',
    averageProcurementLeadTime: '28-36 weeks',
    replacementCycle: '12-15 years',
    levelOfAutomation: 'Semi Automatic',
    percentageWithPLCSCADA: '75%',
    dataIntegrationScore: '7',
    predictiveMaintenanceAdoption: 'Medium',
    cybersecurityReadiness: 'Intermediate',
    plannedCapacityExpansion: '30-35%',
    expectedNewMachineryPurchases: '8-10 major units',
    newFacilityPlanned: 'Yes',
    longTermOpportunityScore: '10',
    customerBenchmarking: 'Strategic Tier 1 Customer',
    additionalComments: 'Largest dairy cooperative, aggressive expansion plans'
  },
  {
    customerName: 'Mother Dairy Fruit & Vegetable Pvt. Ltd.',
    typeOfBusiness: 'Dairy Processor',
    primaryApplicationSegment: 'Dairy, Beverages, Juices',
    facilityType: 'Processing Plant, Distribution',
    numberOfProcessingLines: '12',
    geographicPresence: 'Regional',
    keyContactPerson: 'Manish Bandlish',
    designation: 'Managing Director',
    emailAddress: 'm.bandlish@motherdairy.com',
    phoneNumber: '+91 11 2652 9400',
    linkedInProfile: 'linkedin.com/in/manishbandlish',
    websiteUrl: 'www.motherdairy.com',
    annualEquipmentBudget: '$5-7 Million',
    typicalEquipmentPurchased: 'Pasteurizers, Homogenizers, Aseptic Systems',
    averageProcurementLeadTime: '20-28 weeks',
    replacementCycle: '10-12 years',
    levelOfAutomation: 'Semi Automatic',
    percentageWithPLCSCADA: '70%',
    dataIntegrationScore: '6',
    predictiveMaintenanceAdoption: 'Medium',
    cybersecurityReadiness: 'Intermediate',
    plannedCapacityExpansion: '15-20%',
    expectedNewMachineryPurchases: '4-6 major units',
    newFacilityPlanned: 'No',
    longTermOpportunityScore: '7',
    customerBenchmarking: 'High Potential Customer',
    additionalComments: 'Strong regional player, focus on dairy & beverages'
  },
  {
    customerName: 'Britannia Industries Ltd.',
    typeOfBusiness: 'Food Processor',
    primaryApplicationSegment: 'Dairy, Bakery',
    facilityType: 'Manufacturing Unit, Processing Plant',
    numberOfProcessingLines: '18',
    geographicPresence: 'Export Oriented',
    keyContactPerson: 'Varun Berry',
    designation: 'Managing Director',
    emailAddress: 'v.berry@britannia.co.in',
    phoneNumber: '+91 33 2238 7474',
    linkedInProfile: 'linkedin.com/in/varunberry',
    websiteUrl: 'www.britannia.co.in',
    annualEquipmentBudget: '$6-8 Million',
    typicalEquipmentPurchased: 'Pasteurizers, Sterilizers, UHT Systems',
    averageProcurementLeadTime: '22-30 weeks',
    replacementCycle: '10-12 years',
    levelOfAutomation: 'Fully Automatic',
    percentageWithPLCSCADA: '90%',
    dataIntegrationScore: '8',
    predictiveMaintenanceAdoption: 'High',
    cybersecurityReadiness: 'Advanced',
    plannedCapacityExpansion: '18-22%',
    expectedNewMachineryPurchases: '5-7 major units',
    newFacilityPlanned: 'Yes',
    longTermOpportunityScore: '8',
    customerBenchmarking: 'Strategic Tier 1 Customer',
    additionalComments: 'Premium food brand, strong automation focus'
  },
  {
    customerName: 'Parle Agro Pvt. Ltd.',
    typeOfBusiness: 'Beverage Manufacturer',
    primaryApplicationSegment: 'Juices & Beverages',
    facilityType: 'Manufacturing Unit, Processing Plant',
    numberOfProcessingLines: '14',
    geographicPresence: 'Regional',
    keyContactPerson: 'Nadia Chauhan',
    designation: 'Joint Managing Director',
    emailAddress: 'n.chauhan@parleagro.com',
    phoneNumber: '+91 22 6617 8888',
    linkedInProfile: 'linkedin.com/in/nadiachauhan',
    websiteUrl: 'www.parleagro.com',
    annualEquipmentBudget: '$4-6 Million',
    typicalEquipmentPurchased: 'Pasteurizers, UHT Systems, Aseptic Fillers',
    averageProcurementLeadTime: '18-24 weeks',
    replacementCycle: '8-10 years',
    levelOfAutomation: 'Semi Automatic',
    percentageWithPLCSCADA: '65%',
    dataIntegrationScore: '6',
    predictiveMaintenanceAdoption: 'Medium',
    cybersecurityReadiness: 'Intermediate',
    plannedCapacityExpansion: '12-15%',
    expectedNewMachineryPurchases: '3-5 major units',
    newFacilityPlanned: 'No',
    longTermOpportunityScore: '6',
    customerBenchmarking: 'High Potential Customer',
    additionalComments: 'Strong beverage portfolio, expanding capacity'
  },
  {
    customerName: 'ITC Ltd. - Foods Division',
    typeOfBusiness: 'Food Processor',
    primaryApplicationSegment: 'Meat & Seafood, Dairy',
    facilityType: 'Processing Plant, Manufacturing Unit',
    numberOfProcessingLines: '10',
    geographicPresence: 'Export Oriented',
    keyContactPerson: 'Hemant Malik',
    designation: 'Divisional Chief Executive',
    emailAddress: 'h.malik@itc.in',
    phoneNumber: '+91 33 2288 9371',
    linkedInProfile: 'linkedin.com/in/hemantmalik-itc',
    websiteUrl: 'www.itcportal.com',
    annualEquipmentBudget: '$7-9 Million',
    typicalEquipmentPurchased: 'Sterilizers, Pasteurizers, Retort Systems',
    averageProcurementLeadTime: '24-32 weeks',
    replacementCycle: '12-14 years',
    levelOfAutomation: 'Fully Automatic',
    percentageWithPLCSCADA: '85%',
    dataIntegrationScore: '8',
    predictiveMaintenanceAdoption: 'High',
    cybersecurityReadiness: 'Advanced',
    plannedCapacityExpansion: '25-30%',
    expectedNewMachineryPurchases: '6-8 major units',
    newFacilityPlanned: 'Yes',
    longTermOpportunityScore: '9',
    customerBenchmarking: 'Strategic Tier 1 Customer',
    additionalComments: 'Diversified conglomerate, strong expansion in foods'
  },
  {
    customerName: 'Heritage Foods Ltd.',
    typeOfBusiness: 'Dairy Processor',
    primaryApplicationSegment: 'Dairy',
    facilityType: 'Processing Plant, Cold Storage',
    numberOfProcessingLines: '8',
    geographicPresence: 'Regional',
    keyContactPerson: 'N. Bhuvaneswari',
    designation: 'Managing Director',
    emailAddress: 'n.bhuvaneswari@heritagefoods.in',
    phoneNumber: '+91 40 2331 2544',
    linkedInProfile: 'linkedin.com/in/bhuvaneswari-heritage',
    websiteUrl: 'www.heritagefoods.in',
    annualEquipmentBudget: '$3-5 Million',
    typicalEquipmentPurchased: 'Pasteurizers, Homogenizers',
    averageProcurementLeadTime: '16-24 weeks',
    replacementCycle: '10-12 years',
    levelOfAutomation: 'Semi Automatic',
    percentageWithPLCSCADA: '60%',
    dataIntegrationScore: '5',
    predictiveMaintenanceAdoption: 'Low',
    cybersecurityReadiness: 'Basic',
    plannedCapacityExpansion: '10-15%',
    expectedNewMachineryPurchases: '2-4 major units',
    newFacilityPlanned: 'No',
    longTermOpportunityScore: '5',
    customerBenchmarking: 'Medium Potential Customer',
    additionalComments: 'Regional dairy player, moderate growth'
  },
  {
    customerName: 'Hatsun Agro Product Ltd.',
    typeOfBusiness: 'Dairy Processor',
    primaryApplicationSegment: 'Dairy, Ice Cream',
    facilityType: 'Processing Plant, Manufacturing Unit',
    numberOfProcessingLines: '16',
    geographicPresence: 'Regional',
    keyContactPerson: 'R.G. Chandramogan',
    designation: 'Chairman & Managing Director',
    emailAddress: 'rg.chandramogan@hatsun.com',
    phoneNumber: '+91 44 2836 5555',
    linkedInProfile: 'linkedin.com/in/rgchandramogan',
    websiteUrl: 'www.hatsun.com',
    annualEquipmentBudget: '$5-7 Million',
    typicalEquipmentPurchased: 'Pasteurizers, UHT Systems, Freezers',
    averageProcurementLeadTime: '20-28 weeks',
    replacementCycle: '10-12 years',
    levelOfAutomation: 'Semi Automatic',
    percentageWithPLCSCADA: '70%',
    dataIntegrationScore: '6',
    predictiveMaintenanceAdoption: 'Medium',
    cybersecurityReadiness: 'Intermediate',
    plannedCapacityExpansion: '20-25%',
    expectedNewMachineryPurchases: '4-6 major units',
    newFacilityPlanned: 'Yes',
    longTermOpportunityScore: '7',
    customerBenchmarking: 'High Potential Customer',
    additionalComments: 'Fast growing dairy player, strong South India presence'
  },
  {
    customerName: 'PepsiCo India Holdings',
    typeOfBusiness: 'Beverage Manufacturer',
    primaryApplicationSegment: 'Juices & Beverages',
    facilityType: 'Manufacturing Unit',
    numberOfProcessingLines: '20',
    geographicPresence: 'Export Oriented',
    keyContactPerson: 'Ahmed ElSheikh',
    designation: 'President - PepsiCo India',
    emailAddress: 'a.elsheikh@pepsico.com',
    phoneNumber: '+91 124 433 6000',
    linkedInProfile: 'linkedin.com/in/ahmedelsheikhpepsico',
    websiteUrl: 'www.pepsicoindia.co.in',
    annualEquipmentBudget: '$10-12 Million',
    typicalEquipmentPurchased: 'Pasteurizers, UHT Systems, Aseptic Fillers',
    averageProcurementLeadTime: '26-34 weeks',
    replacementCycle: '10-12 years',
    levelOfAutomation: 'Fully Automatic',
    percentageWithPLCSCADA: '100%',
    dataIntegrationScore: '10',
    predictiveMaintenanceAdoption: 'High',
    cybersecurityReadiness: 'Advanced',
    plannedCapacityExpansion: '15-20%',
    expectedNewMachineryPurchases: '7-9 major units',
    newFacilityPlanned: 'Yes',
    longTermOpportunityScore: '10',
    customerBenchmarking: 'Strategic Tier 1 Customer',
    additionalComments: 'Global beverage giant, highest automation standards'
  },
  {
    customerName: 'Coca-Cola India Pvt. Ltd.',
    typeOfBusiness: 'Beverage Manufacturer',
    primaryApplicationSegment: 'Juices & Beverages',
    facilityType: 'Manufacturing Unit, Processing Plant',
    numberOfProcessingLines: '18',
    geographicPresence: 'Export Oriented',
    keyContactPerson: 'Sanket Ray',
    designation: 'President & CEO',
    emailAddress: 's.ray@coca-cola.com',
    phoneNumber: '+91 124 238 6000',
    linkedInProfile: 'linkedin.com/in/sanketray',
    websiteUrl: 'www.coca-colaindia.com',
    annualEquipmentBudget: '$10-12 Million',
    typicalEquipmentPurchased: 'Pasteurizers, Aseptic Systems, UHT Systems',
    averageProcurementLeadTime: '26-34 weeks',
    replacementCycle: '10-12 years',
    levelOfAutomation: 'Fully Automatic',
    percentageWithPLCSCADA: '100%',
    dataIntegrationScore: '10',
    predictiveMaintenanceAdoption: 'High',
    cybersecurityReadiness: 'Advanced',
    plannedCapacityExpansion: '15-18%',
    expectedNewMachineryPurchases: '6-8 major units',
    newFacilityPlanned: 'Yes',
    longTermOpportunityScore: '10',
    customerBenchmarking: 'Strategic Tier 1 Customer',
    additionalComments: 'Global leader, advanced technology adoption'
  }
]

interface PropositionProps {
  title: string
  isOpen: boolean
  onToggle: () => void
  children: React.ReactNode
}

function Proposition({ title, isOpen, onToggle, children }: PropositionProps) {
  return (
    <div className="border border-gray-200 rounded-lg mb-4">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between px-6 py-4 bg-white hover:bg-gray-50 rounded-lg transition-colors"
      >
        <span className="text-lg font-semibold text-black">{title}</span>
        {isOpen ? (
          <ChevronUp className="h-5 w-5 text-gray-500" />
        ) : (
          <ChevronDown className="h-5 w-5 text-gray-500" />
        )}
      </button>
      {isOpen && (
        <div className="px-2 pb-4 bg-white rounded-b-lg">
          {children}
        </div>
      )}
    </div>
  )
}

interface CustomerIntelligenceDatabaseProps {
  title?: string
  height?: number
}

export default function CustomerIntelligenceDatabase({ title }: CustomerIntelligenceDatabaseProps) {
  const [openProposition, setOpenProposition] = useState<number | null>(1)

  const toggleProposition = (num: number) => {
    setOpenProposition(openProposition === num ? null : num)
  }

  // Customer Information header cells (6 columns)
  const renderCustomerInfoHeaders = () => (
    <>
      <th className="bg-[#D4A574] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[180px]">
        Customer Name/Company Name
      </th>
      <th className="bg-[#D4A574] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[180px]">
        <div>Type of Business</div>
        <div className="font-normal text-[10px] text-gray-600">(Food Processor, Beverage Manufacturer, Dairy Processor, Meat Processor)</div>
      </th>
      <th className="bg-[#D4A574] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[180px]">
        <div>Primary Application Segment</div>
        <div className="font-normal text-[10px] text-gray-600">(Dairy, Juices & Beverages, Meat & Seafood)</div>
      </th>
      <th className="bg-[#D4A574] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[200px]">
        <div>Facility Type</div>
        <div className="font-normal text-[10px] text-gray-600">(Processing Plant, Manufacturing Unit, Cold Storage, Distribution)</div>
      </th>
      <th className="bg-[#D4A574] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[150px]">
        Number of Processing Lines
      </th>
      <th className="bg-[#D4A574] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[150px]">
        <div>Geographic Presence</div>
        <div className="font-normal text-[10px] text-gray-600">(Local, Regional, Export Oriented)</div>
      </th>
    </>
  )

  // Contact Details header cells (6 columns)
  const renderContactHeaders = () => (
    <>
      <th className="bg-[#87CEEB] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black whitespace-nowrap">Key Contact Person</th>
      <th className="bg-[#87CEEB] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black whitespace-nowrap">Designation/Role</th>
      <th className="bg-[#87CEEB] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black whitespace-nowrap">Email Address</th>
      <th className="bg-[#87CEEB] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black whitespace-nowrap">Phone/WhatsApp Number</th>
      <th className="bg-[#87CEEB] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black whitespace-nowrap">LinkedIn Profile</th>
      <th className="bg-[#87CEEB] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black whitespace-nowrap">Website URL</th>
    </>
  )

  // Procurement & Purchase Metrics header cells (4 columns)
  const renderProcurementHeaders = () => (
    <>
      <th className="bg-[#FFE4C4] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[180px]">
        <div>Annual Equipment Purchase Budget</div>
        <div className="font-normal text-[10px] text-gray-600">(US$)</div>
      </th>
      <th className="bg-[#FFE4C4] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[220px]">
        <div>Typical Equipment Purchased</div>
        <div className="font-normal text-[10px] text-gray-600">(Sterilizers, Pasteurizers, UHT Systems)</div>
      </th>
      <th className="bg-[#FFE4C4] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[180px]">
        <div>Average Procurement Lead Time</div>
        <div className="font-normal text-[10px] text-gray-600">(Weeks)</div>
      </th>
      <th className="bg-[#FFE4C4] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[180px]">
        <div>Replacement Cycle of Machinery</div>
        <div className="font-normal text-[10px] text-gray-600">(Years)</div>
      </th>
    </>
  )

  // Digital & Technology Adoption Metrics header cells (5 columns)
  const renderDigitalTechHeaders = () => (
    <>
      <th className="bg-[#FFE4E1] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[150px]">
        <div>Level of Automation</div>
        <div className="font-normal text-[10px] text-gray-600">(Manual, Semi Automatic, Fully)</div>
      </th>
      <th className="bg-[#FFE4E1] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[180px]">
        <div>Percentage of Lines with PLC or SCADA Control</div>
      </th>
      <th className="bg-[#FFE4E1] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[180px]">
        <div>Data Integration Capability Score</div>
        <div className="font-normal text-[10px] text-gray-600">(from 1 to 10)</div>
      </th>
      <th className="bg-[#FFE4E1] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[200px]">
        <div>Predictive Maintenance Tools Adoption</div>
        <div className="font-normal text-[10px] text-gray-600">(Low, Medium, High)</div>
      </th>
      <th className="bg-[#FFE4E1] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[200px]">
        <div>Cybersecurity and Data Compliance Readiness</div>
        <div className="font-normal text-[10px] text-gray-600">(Basic, Intermediate, Advanced)</div>
      </th>
    </>
  )

  // Future Demand & Expansion Metrics header cells (4 columns)
  const renderFutureDemandHeaders = () => (
    <>
      <th className="bg-[#F0E68C] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[200px]">
        <div>Planned Capacity Expansion in Next 3 Years</div>
        <div className="font-normal text-[10px] text-gray-600">(Percentage or Volume)</div>
      </th>
      <th className="bg-[#F0E68C] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[200px]">
        <div>Expected New Machinery Purchases in Next 3 Years</div>
      </th>
      <th className="bg-[#F0E68C] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[150px]">
        <div>New Facility Construction Planned</div>
        <div className="font-normal text-[10px] text-gray-600">(Yes or No)</div>
      </th>
      <th className="bg-[#F0E68C] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[150px]">
        <div>Long Term Opportunity Score</div>
        <div className="font-normal text-[10px] text-gray-600">[1 to 10]</div>
      </th>
    </>
  )

  // CMI Insights header cells (2 columns)
  const renderCMIHeaders = () => (
    <>
      <th className="bg-[#ADD8E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[180px]">
        <div>Customer Benchmarking Summary</div>
        <div className="font-normal text-[10px] text-gray-600">(Potential Customers)</div>
      </th>
      <th className="bg-[#ADD8E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[200px]">
        <div>Additional Comments/Notes by CMI team</div>
      </th>
    </>
  )

  // Customer Information data cells (6 columns)
  const renderCustomerInfoCells = (customer: CustomerData) => (
    <>
      <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.customerName}</td>
      <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.typeOfBusiness}</td>
      <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.primaryApplicationSegment}</td>
      <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.facilityType}</td>
      <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.numberOfProcessingLines}</td>
      <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.geographicPresence}</td>
    </>
  )

  // Contact Details data cells (6 columns)
  const renderContactCells = (customer: CustomerData) => (
    <>
      <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.keyContactPerson}</td>
      <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.designation}</td>
      <td className="border border-gray-300 px-3 py-2 text-sm text-blue-600 hover:underline">
        <a href={`mailto:${customer.emailAddress}`}>{customer.emailAddress}</a>
      </td>
      <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.phoneNumber}</td>
      <td className="border border-gray-300 px-3 py-2 text-sm text-blue-600 hover:underline">
        <a href={`https://${customer.linkedInProfile}`} target="_blank" rel="noopener noreferrer">{customer.linkedInProfile}</a>
      </td>
      <td className="border border-gray-300 px-3 py-2 text-sm text-blue-600 hover:underline">
        <a href={`https://${customer.websiteUrl}`} target="_blank" rel="noopener noreferrer">{customer.websiteUrl}</a>
      </td>
    </>
  )

  // Procurement & Purchase Metrics data cells (4 columns)
  const renderProcurementCells = (customer: CustomerData) => (
    <>
      <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.annualEquipmentBudget}</td>
      <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.typicalEquipmentPurchased}</td>
      <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.averageProcurementLeadTime}</td>
      <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.replacementCycle}</td>
    </>
  )

  // Digital & Technology Adoption Metrics data cells (5 columns)
  const renderDigitalTechCells = (customer: CustomerData) => (
    <>
      <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.levelOfAutomation}</td>
      <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.percentageWithPLCSCADA}</td>
      <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.dataIntegrationScore}</td>
      <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.predictiveMaintenanceAdoption}</td>
      <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.cybersecurityReadiness}</td>
    </>
  )

  // Future Demand & Expansion Metrics data cells (4 columns)
  const renderFutureDemandCells = (customer: CustomerData) => (
    <>
      <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.plannedCapacityExpansion}</td>
      <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.expectedNewMachineryPurchases}</td>
      <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.newFacilityPlanned}</td>
      <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.longTermOpportunityScore}</td>
    </>
  )

  // CMI Insights data cells (2 columns)
  const renderCMICells = (customer: CustomerData) => (
    <>
      <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.customerBenchmarking}</td>
      <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.additionalComments}</td>
    </>
  )

  // Proposition 1 Table - Customer Information (6) + Contact Details (6) = 12 columns
  const renderProposition1Table = () => (
    <div className="overflow-x-auto">
      <table className="min-w-full border-collapse">
        <thead>
          <tr>
            <th colSpan={6} className="bg-[#C8A882] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              Customer Information
            </th>
            <th colSpan={6} className="bg-[#5DADE2] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              Contact Details
            </th>
          </tr>
          <tr className="bg-gray-100">
            {renderCustomerInfoHeaders()}
            {renderContactHeaders()}
          </tr>
        </thead>
        <tbody>
          {sampleCustomerData.map((customer, index) => (
            <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
              {renderCustomerInfoCells(customer)}
              {renderContactCells(customer)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )

  // Proposition 2 Table - Customer Info (6) + Contact (6) + Procurement (4) = 16 columns
  const renderProposition2Table = () => (
    <div className="overflow-x-auto">
      <table className="min-w-full border-collapse">
        <thead>
          <tr>
            <th colSpan={6} className="bg-[#C8A882] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              Customer Information
            </th>
            <th colSpan={6} className="bg-[#5DADE2] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              Contact Details
            </th>
            <th colSpan={4} className="bg-[#F4D03F] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              Procurement & Purchase Metrics
            </th>
          </tr>
          <tr className="bg-gray-100">
            {renderCustomerInfoHeaders()}
            {renderContactHeaders()}
            {renderProcurementHeaders()}
          </tr>
        </thead>
        <tbody>
          {sampleCustomerData.map((customer, index) => (
            <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
              {renderCustomerInfoCells(customer)}
              {renderContactCells(customer)}
              {renderProcurementCells(customer)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )

  // Proposition 3 Table - All sections: Customer Info (6) + Contact (6) + Procurement (4) + Digital (5) + Future (4) + CMI (2) = 27 columns
  const renderProposition3Table = () => (
    <div className="overflow-x-auto">
      <table className="min-w-full border-collapse">
        <thead>
          <tr>
            <th colSpan={6} className="bg-[#C8A882] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              Customer Information
            </th>
            <th colSpan={6} className="bg-[#5DADE2] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              Contact Details
            </th>
            <th colSpan={4} className="bg-[#F4D03F] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              Procurement & Purchase Metrics
            </th>
            <th colSpan={5} className="bg-[#F1948A] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              Digital & Technology Adoption Metrics
            </th>
            <th colSpan={4} className="bg-[#F4E96C] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              Future Demand & Expansion Metrics
            </th>
            <th colSpan={2} className="bg-[#85C1E9] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              CMI Insights
            </th>
          </tr>
          <tr className="bg-gray-100">
            {renderCustomerInfoHeaders()}
            {renderContactHeaders()}
            {renderProcurementHeaders()}
            {renderDigitalTechHeaders()}
            {renderFutureDemandHeaders()}
            {renderCMIHeaders()}
          </tr>
        </thead>
        <tbody>
          {sampleCustomerData.map((customer, index) => (
            <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
              {renderCustomerInfoCells(customer)}
              {renderContactCells(customer)}
              {renderProcurementCells(customer)}
              {renderDigitalTechCells(customer)}
              {renderFutureDemandCells(customer)}
              {renderCMICells(customer)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )

  return (
    <div className="w-full">
      <h2 className="text-xl font-bold text-black mb-6">Customer Intelligence Database</h2>

      <Proposition
        title="Proposition 1 - Basic"
        isOpen={openProposition === 1}
        onToggle={() => toggleProposition(1)}
      >
        {renderProposition1Table()}
      </Proposition>

      <Proposition
        title="Proposition 2 - Advanced"
        isOpen={openProposition === 2}
        onToggle={() => toggleProposition(2)}
      >
        {renderProposition2Table()}
      </Proposition>

      <Proposition
        title="Proposition 3 - Premium"
        isOpen={openProposition === 3}
        onToggle={() => toggleProposition(3)}
      >
        {renderProposition3Table()}
      </Proposition>
    </div>
  )
}
