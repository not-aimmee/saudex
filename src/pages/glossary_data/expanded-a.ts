import type { Article } from '../resources/glossary-detail'

export const articles: Record<string, Article> = {
  "air-waybill-awb": {
    "eyebrow": "Freight glossary",
    "title": "Air Waybill (AWB): Meaning, Number Format, Types and How to Read One | Saudex Global",
    "metaDescription": "An air waybill is the transport document for air cargo. Learn what it contains, how the 11-digit number works, MAWB vs HAWB and common mistakes.",
    "summary": "An air waybill (AWB) is the transport document issued by an airline or its agent that serves as the contract of carriage, a receipt for the cargo and the basis for charges.",
    "sections": [
      {
        "id": "definition",
        "title": "What is an Air Waybill (AWB)?",
        "paragraphs": [
          "The AWB is the main document for air freight. Unlike an ocean bill of lading, it is non-negotiable, which means it is not a document of title. The consignee named on the AWB is the party entitled to receive the goods. The AWB also carries the number used to track the shipment."
        ]
      },
      {
        "id": "how-it-works",
        "title": "How an Air Waybill (AWB) works",
        "subsections": [
          {
            "title": "The AWB number",
            "paragraphs": [
              "An AWB number has 11 digits. The first three digits are the airline prefix. The next eight digits are a serial number, with the last digit acting as a check digit. For example, 176-1234 5675 would show an airline prefix of 176. You can use the full number to track the shipment on the airline's website."
            ]
          },
          {
            "title": "Master and house AWBs",
            "bullets": [
              "Master air waybill (MAWB): issued by the airline to the forwarder. It covers the whole consolidated shipment.",
              "House air waybill (HAWB): issued by the forwarder to each shipper within a consolidation."
            ]
          },
          {
            "title": "What appears on an AWB",
            "bullets": [
              "Shipper and consignee names and addresses",
              "Airport of departure and destination",
              "Number of pieces, gross weight and chargeable weight",
              "Description of goods, and handling or dangerous goods information",
              "Rate, charges and whether they are prepaid or collect",
              "Declared value for carriage and for customs",
              "Airline details and flight information where shown"
            ]
          },
          {
            "title": "Steps in the process",
            "steps": [
              "The shipper or forwarder books space with the airline.",
              "Cargo is delivered to the airport or the airline's handling agent and screened.",
              "The AWB is prepared from the shipper's details, with weight and dimensions verified.",
              "The airline accepts the cargo and issues or validates the AWB.",
              "Customs data is filed at origin and destination.",
              "On arrival, the consignee or its agent clears customs and collects the cargo."
            ]
          }
        ]
      },
      {
        "id": "why-it-matters",
        "title": "Why an Air Waybill (AWB) matters",
        "paragraphs": [
          "Errors on the AWB can cause customs delays, billing disputes and problems at release. Details must match the commercial invoice and packing list. The AWB also sets the basis for liability. Under the Montreal Convention, carrier liability for cargo is limited per kilogram unless a higher value is declared, so shippers should consider declaring value or buying insurance. Because the AWB is non-negotiable, the shipper cannot use it to control the goods after dispatch in the way an original ocean B/L allows. Payment security needs to come from other terms."
        ]
      },
      {
        "id": "example",
        "title": "Air Waybill (AWB) example",
        "paragraphs": [
          "A forwarder in Singapore consolidates five shipments bound for Dubai. The airline issues MAWB 176-12345675 to the forwarder. The forwarder issues five HAWBs to the shippers. At Dubai, the destination agent presents the MAWB for cargo release, then delivers each shipment to its consignee."
        ]
      },
      {
        "id": "key-points",
        "title": "Key points to remember",
        "bullets": [
          "Non-negotiable: not a document of title.",
          "The 11-digit number begins with the airline prefix and is used to track the shipment.",
          "MAWB is airline to forwarder; HAWB is forwarder to shipper.",
          "Freight is charged on chargeable weight.",
          "Details must match the invoice and packing list.",
          "Declare value or insure the cargo to cover loss beyond carrier limits."
        ]
      }
    ],
    "faqs": [
      {
        "question": "Is an air waybill a document of title?",
        "answer": "No. It is non-negotiable."
      },
      {
        "question": "What is the difference between an AWB and a bill of lading?",
        "answer": "An AWB is for air cargo and is not a title document; a B/L is for sea cargo and may be negotiable."
      },
      {
        "question": "How do I track an AWB?",
        "answer": "Enter the 11-digit number on the airline's cargo tracking page."
      },
      {
        "question": "Who issues the AWB?",
        "answer": "The airline or its authorised agent, such as an IATA forwarder."
      },
      {
        "question": "What is the difference between MAWB and HAWB?",
        "answer": "The MAWB covers the whole consolidation; each HAWB covers a single shipper's cargo."
      }
    ],
    "related": [
      "Master Air Waybill (MAWB)",
      "House Air Waybill (HAWB)",
      "Air Freight",
      "Chargeable Weight",
      "Montreal Convention",
      "IATA (International Air Transport Association)"
    ]
  },
  "agent": {
    "eyebrow": "Freight glossary",
    "title": "Agent in International Trade: Types (Sales, Buying, Shipping, Customs), Agent vs Distributor and Agency Agreements | Saudex Global",
    "metaDescription": "An agent acts on behalf of a principal without owning the goods. Learn the types of agents, how agents are paid, agent vs distributor, what an agency agreement should cover and how commercial agency laws in the Gulf and elsewhere can affect you.",
    "summary": "An agent is a person or company authorised to act on behalf of another party, the principal, in a trade or shipping transaction, usually without owning the goods.",
    "sections": [
      {
        "id": "definition",
        "title": "What is an Agent?",
        "paragraphs": [
          "The agent represents the principal and can bring about contracts between the principal and third parties. The agent normally earns a commission or fee and does not take title to the goods. The scope of authority is set out in the agency agreement or power of attorney."
        ]
      },
      {
        "id": "how-it-works",
        "title": "How an Agent works",
        "subsections": [
          {
            "title": "Types of agents",
            "bullets": [
              "Sales or commercial agent: finds buyers for the principal's goods in a territory.",
              "Buying or sourcing agent: finds suppliers and manages purchasing for a buyer.",
              "Shipping agent: represents a carrier or shipowner at a port.",
              "Customs agent or broker: files declarations on behalf of importers and exporters.",
              "Freight agent: books and handles cargo for a forwarder or shipper.",
              "Del credere agent: guarantees the buyer's payment in return for an extra commission.",
              "Exclusive or sole agent: the only agent in a territory."
            ]
          },
          {
            "title": "How agents are paid",
            "bullets": [
              "Commission: a percentage of sales value.",
              "Retainer or fixed fee: for services over a period.",
              "Fee per transaction.",
              "Combination: a retainer plus commission."
            ]
          },
          {
            "title": "Agent vs distributor",
            "bullets": [
              "Agent: acts for the principal, does not own the goods and earns commission.",
              "Distributor: buys goods and resells them in its own name, earns a margin and takes stock and credit risk."
            ],
            "paragraphs": [
              "Choosing between them depends on control, risk and market knowledge."
            ]
          },
          {
            "title": "What an agency agreement should cover",
            "bullets": [
              "Parties, scope of authority and territory",
              "Exclusivity and non-compete terms",
              "Products and prices",
              "Commission rate, when earned and how paid",
              "Duration, renewal and termination",
              "Reporting and sales targets",
              "Confidentiality and intellectual property",
              "Governing law and dispute resolution",
              "Compensation or indemnity on termination, where required by law"
            ]
          },
          {
            "title": "Commercial agency laws",
            "paragraphs": [
              "Some countries have laws that protect local agents and regulate registration, exclusivity and termination. Several Gulf countries have commercial agency laws that can affect how agents are appointed and terminated, and some European countries require compensation on termination. Check the law of the agent's territory before signing."
            ]
          },
          {
            "title": "Step by step: appointing an agent",
            "steps": [
              "Define your goals and the territory.",
              "Check legal requirements and registration rules.",
              "Qualify candidates and check references.",
              "Negotiate a written agreement.",
              "Train and support the agent.",
              "Monitor performance and review regularly."
            ]
          },
          {
            "title": "Country notes",
            "paragraphs": [
              "Agents are widely used for market entry in the Gulf, India and Southeast Asia, where local relationships matter. Get legal advice on local agency laws and on registering the agency, if required."
            ]
          }
        ]
      },
      {
        "id": "why-it-matters",
        "title": "Why an Agent matters",
        "paragraphs": [
          "A good agent opens doors to new markets with less risk and investment. A poorly drafted agreement can create costly obligations, especially when terminating."
        ]
      },
      {
        "id": "example",
        "title": "Agent example",
        "paragraphs": [
          "A manufacturer appoints a sales agent in the Gulf. The agent introduces buyers and earns a commission on sales, while the manufacturer invoices customers directly."
        ]
      },
      {
        "id": "key-points",
        "title": "Key points to remember",
        "bullets": [
          "Acts on behalf of a principal and does not own the goods.",
          "Many types: sales, buying, shipping and customs agents.",
          "Paid by commission, fee or both.",
          "Different from a distributor.",
          "Agency agreements should be in writing.",
          "Check local agency laws before appointing."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What is an agent in trade?",
        "answer": "Someone authorised to act for another party."
      },
      {
        "question": "What is the difference between an agent and a distributor?",
        "answer": "An agent acts for you and earns commission; a distributor buys and resells."
      },
      {
        "question": "How much commission do agents earn?",
        "answer": "It varies by industry and market; agree it in writing."
      },
      {
        "question": "Do I need to register an agent?",
        "answer": "Some countries require it."
      },
      {
        "question": "Can I terminate an agency agreement?",
        "answer": "Yes, but check notice and compensation rules."
      }
    ],
    "related": [
      "Distributor",
      "Buyer's Agent",
      "Sourcing Agent",
      "Customs Broker",
      "Declaring Agent (DA)",
      "Key Account"
    ],
    "cta": "Looking for reliable logistics partners to support your agents and distributors in new markets? Contact Saudex Global."
  },
  "ata-carnet": {
    "eyebrow": "Freight glossary",
    "title": "ATA Carnet: What It Is, How to Get One, Countries, Cost and Use for Samples, Exhibitions and Equipment | Saudex Global",
    "metaDescription": "An ATA Carnet is an international customs document that allows temporary import of goods without duty. Learn what it covers, how to apply, validity, security, how stamping works, which countries accept it and common mistakes.",
    "summary": "An ATA Carnet is an international customs document that lets goods enter countries temporarily without paying duty or posting separate customs bonds.",
    "sections": [
      {
        "id": "definition",
        "title": "What is an ATA Carnet?",
        "paragraphs": [
          "Often called a \"passport for goods\", the carnet is used for temporary admission of items such as commercial samples, professional equipment and goods for exhibitions and fairs. It is based on international customs conventions and is accepted in many countries. The goods must be re-exported within the carnet's validity, which is up to one year."
        ]
      },
      {
        "id": "how-it-works",
        "title": "How an ATA Carnet works",
        "subsections": [
          {
            "title": "What it covers",
            "bullets": [
              "Commercial samples: items shown to prospective customers.",
              "Professional equipment: tools and equipment for work abroad, such as cameras, instruments and machinery.",
              "Exhibition and fair goods: items displayed at trade shows."
            ]
          },
          {
            "title": "What it does not cover",
            "bullets": [
              "Consumables and items that will be used up or sold",
              "Goods for processing or repair in many cases",
              "Postal traffic",
              "Goods that will remain in the destination country"
            ]
          },
          {
            "title": "Who issues it",
            "paragraphs": [
              "A national chamber of commerce or authorised issuing association in the home country issues the carnet. It acts as the guarantor to customs authorities in the countries visited, and in turn requires security from the carnet holder, such as a deposit or bank guarantee. In Singapore, the Singapore International Chamber of Commerce is the authorised body. Other countries have their own issuing associations."
            ]
          },
          {
            "title": "Step by step",
            "steps": [
              "Check that the countries on your route accept the carnet and whether your goods qualify.",
              "Prepare a detailed general list of the goods with descriptions, quantities, values, serial numbers and countries of origin.",
              "Apply to the issuing association, and provide security.",
              "Receive the carnet, with vouchers for each country and for transit.",
              "Present the carnet to customs when leaving your country, entering each country and re-exporting.",
              "Return the goods within the validity period and return the carnet to the issuer to release the security."
            ],
            "paragraphs": [
              "Customs stamps the vouchers each time."
            ]
          },
          {
            "title": "Risks and mistakes",
            "bullets": [
              "Not re-exporting: if goods are not re-exported, duty and taxes can be claimed against the guarantee.",
              "Incorrect lists: errors can cause delays or refusal at borders.",
              "Missing stamps: failing to get entry or exit stamps can lead to claims.",
              "Using it for goods that do not qualify: such as consumables.",
              "Exceeding validity: the carnet expires, and goods may have to be declared normally."
            ]
          },
          {
            "title": "Country notes",
            "paragraphs": [
              "Many countries in Asia, Europe, the Americas and the Gulf accept ATA carnets, but coverage varies and conditions differ. Some countries accept the carnet for exhibitions only or have special rules. Check the current list of participating countries and the specific rules before you travel or ship."
            ]
          }
        ]
      },
      {
        "id": "why-it-matters",
        "title": "Why an ATA Carnet matters",
        "paragraphs": [
          "For companies that travel with samples or equipment, or send goods to trade fairs, a carnet can save duty, time and paperwork. It is especially useful for repeated trips to several countries."
        ]
      },
      {
        "id": "example",
        "title": "ATA Carnet example",
        "paragraphs": [
          "A company from Singapore sends sample products to an exhibition in the Gulf and later to another country. It uses one carnet, which is stamped on entry and exit in each country, and returns the goods within the validity period."
        ]
      },
      {
        "id": "key-points",
        "title": "Key points to remember",
        "bullets": [
          "Allows duty-free temporary import for qualifying goods.",
          "Valid for up to one year.",
          "Issued by a chamber or authorised association that requires security.",
          "Goods must be re-exported and listed accurately.",
          "Not for consumables or goods that will be sold.",
          "Check each country's acceptance and rules."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What is an ATA Carnet?",
        "answer": "An international customs document for temporary import and export of goods."
      },
      {
        "question": "How long is it valid?",
        "answer": "Up to one year."
      },
      {
        "question": "What goods qualify?",
        "answer": "Samples, professional equipment and exhibition goods."
      },
      {
        "question": "Who issues a carnet?",
        "answer": "An authorised chamber or association."
      },
      {
        "question": "What happens if goods are not returned?",
        "answer": "Duty and taxes can be claimed against the guarantee."
      }
    ],
    "related": [
      "Customs Bond",
      "Re-export",
      "Customs Declaration",
      "Export Documentation",
      "Duty Drawback",
      "Export Declaration"
    ],
    "cta": "Sending samples or equipment to exhibitions in the Gulf, India or Asia? Contact Saudex Global for logistics and documentation support."
  },
  "authorized-economic-operator-aeo": {
    "eyebrow": "Freight glossary",
    "title": "Authorized Economic Operator (AEO): Benefits, Requirements, Mutual Recognition and AEO Programmes by Country | Saudex Global",
    "metaDescription": "An AEO is a business certified by customs as a secure and compliant trader. Learn the benefits, how certification works, mutual recognition arrangements, and how AEO programmes in Singapore, Malaysia, the Gulf, India, the EU and the US compare.",
    "summary": "An Authorized Economic Operator (AEO) is a business certified by customs as a secure and compliant participant in the international supply chain.",
    "sections": [
      {
        "id": "definition",
        "title": "What is an Authorized Economic Operator?",
        "paragraphs": [
          "AEO programmes are based on the World Customs Organization's SAFE Framework of Standards. Customs authorities recognise approved companies as lower risk. In return, certified businesses may receive facilitation benefits such as fewer inspections, priority clearance and simplified procedures. Programmes exist in most major trading countries under different names."
        ]
      },
      {
        "id": "how-it-works",
        "title": "How an Authorized Economic Operator works",
        "subsections": [
          {
            "title": "Who can apply",
            "paragraphs": [
              "Manufacturers, importers, exporters, freight forwarders, customs brokers, carriers, warehouse operators and others in the supply chain, depending on the programme."
            ]
          },
          {
            "title": "Typical requirements",
            "bullets": [
              "A good record of compliance with customs and other laws",
              "Satisfactory record-keeping and management systems",
              "Financial solvency",
              "Security and safety standards for premises, cargo, people and business partners",
              "Documented procedures and risk assessment"
            ]
          },
          {
            "title": "Step by step",
            "steps": [
              "Assess your processes against the programme's criteria.",
              "Prepare a self-assessment and supporting documents.",
              "Submit the application to the customs authority.",
              "Customs reviews documents and may audit premises.",
              "If approved, the company is certified, often for a fixed period.",
              "The company maintains standards and undergoes periodic reviews."
            ]
          },
          {
            "title": "Typical benefits",
            "bullets": [
              "Lower inspection rates and faster release",
              "Priority treatment when controls are needed",
              "Possible simplified procedures",
              "Recognition by other countries under mutual recognition arrangements",
              "Better security and compliance processes",
              "Competitive advantage with customers"
            ]
          },
          {
            "title": "Mutual recognition arrangements",
            "paragraphs": [
              "Countries sign mutual recognition arrangements (MRAs) so that AEOs certified in one country receive benefits in another. Existing MRAs differ and change, so check the current list for your trade lanes."
            ]
          },
          {
            "title": "AEO programmes in different countries",
            "bullets": [
              "Singapore: the Secure Trade Partnership (STP).",
              "Malaysia: an AEO programme run by the Royal Malaysian Customs Department.",
              "Gulf countries: several have AEO or similar trusted trader programmes, such as in the UAE and Saudi Arabia.",
              "India: the AEO programme has tiers for different levels of compliance.",
              "European Union: the AEO programme with customs simplification and security certificates.",
              "United States: the Customs Trade Partnership Against Terrorism (C-TPAT).",
              "China, Japan, Korea and others: national AEO programmes."
            ],
            "paragraphs": [
              "Names, tiers and benefits differ, so check the details of each programme."
            ]
          },
          {
            "title": "Country notes",
            "paragraphs": [
              "Companies serving customers across Asia, the Gulf, Europe and the Americas may benefit from certification in more than one programme, especially if MRAs exist between the countries."
            ]
          }
        ]
      },
      {
        "id": "why-it-matters",
        "title": "Why an Authorized Economic Operator matters",
        "paragraphs": [
          "Certification signals trust and can make supply chains faster and more predictable. It is voluntary, but customers increasingly ask for it, especially in security-sensitive trades."
        ]
      },
      {
        "id": "example",
        "title": "Authorized Economic Operator example",
        "paragraphs": [
          "A freight forwarder obtains AEO certification in its home country. Its customers benefit from lower inspection rates at home and, through an MRA, in a partner country."
        ]
      },
      {
        "id": "key-points",
        "title": "Key points to remember",
        "bullets": [
          "Voluntary certification as a trusted trader.",
          "Based on compliance, security and financial standards.",
          "Brings facilitation benefits.",
          "MRAs extend benefits abroad.",
          "Programmes differ by country.",
          "Needs ongoing compliance."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What is an AEO?",
        "answer": "A customs-certified trusted trader."
      },
      {
        "question": "Is AEO mandatory?",
        "answer": "No, it is voluntary."
      },
      {
        "question": "What is an MRA?",
        "answer": "An agreement where countries recognise each other's AEO programmes."
      },
      {
        "question": "What is the Singapore equivalent?",
        "answer": "The Secure Trade Partnership."
      },
      {
        "question": "Who can apply?",
        "answer": "Companies in the supply chain that meet the criteria."
      }
    ],
    "related": [
      "Secure Trade Partnership (STP)",
      "Customs Trade Partnership Against Terrorism (C-TPAT)",
      "Trade Compliance",
      "Known Shipper",
      "WCO (World Customs Organization)"
    ],
    "cta": "Looking for a security-conscious, compliance-focused logistics partner? Contact Saudex Global."
  },
  "arrival-notice": {
    "eyebrow": "Freight glossary",
    "title": "Arrival Notice in Shipping: What It Is, What to Do When You Receive One and How to Avoid Demurrage | Saudex Global",
    "metaDescription": "An arrival notice tells the consignee that cargo is about to arrive. Learn what it contains, who sends it, the steps after receiving it, delivery order and charges, and how to avoid demurrage and detention.",
    "summary": "An arrival notice is a notification from the carrier or forwarder that cargo is about to arrive at the destination.",
    "sections": [
      {
        "id": "definition",
        "title": "What is an Arrival Notice?",
        "paragraphs": [
          "The arrival notice tells the consignee or notify party that a shipment is arriving and what they need to do to collect it. It usually includes the vessel or flight details, expected arrival date and a list of charges due at destination. It is the starting signal for customs clearance and collection planning."
        ]
      },
      {
        "id": "how-it-works",
        "title": "How an Arrival Notice works",
        "subsections": [
          {
            "title": "What it includes",
            "bullets": [
              "Bill of lading or air waybill number",
              "Vessel and voyage or flight details",
              "ETA and port or airport of discharge",
              "Container numbers, seal numbers and cargo description",
              "Shipper and consignee details",
              "Destination charges, such as terminal handling and documentation",
              "Free time and the last free day, where stated",
              "Instructions for obtaining the delivery order"
            ]
          },
          {
            "title": "Who sends it",
            "paragraphs": [
              "The carrier or its local agent, or the freight forwarder's destination agent, sends it. It is usually sent a few days before arrival."
            ]
          },
          {
            "title": "Step by step: what to do on receiving it",
            "steps": [
              "Check the details against the booking and invoice.",
              "Confirm your customs broker and prepare the import declaration, permits and certificates.",
              "Arrange payment of freight and destination charges, if due.",
              "Present the original bill of lading, or confirm telex release or sea waybill.",
              "Obtain the delivery order after charges are paid.",
              "Book trucking and confirm that the warehouse can receive the cargo.",
              "Plan around the last free day."
            ]
          }
        ]
      },
      {
        "id": "why-it-matters",
        "title": "Why timing matters",
        "paragraphs": [
          "Free time usually starts at discharge. If you do not start clearance when you receive the arrival notice, cargo can sit in the terminal and attract demurrage and storage charges."
        ],
        "subsections": [
          {
            "title": "Arrival notice vs delivery order",
            "bullets": [
              "Arrival notice: informs you that cargo is arriving and lists what is needed.",
              "Delivery order: authorises release of the cargo, issued after payment and surrender of the B/L."
            ]
          },
          {
            "title": "Common problems",
            "bullets": [
              "Notice sent to the wrong party or address",
              "Late notice or no notice",
              "Incorrect charges",
              "Missing instructions for release",
              "Cargo arriving earlier or later than the notice date"
            ]
          },
          {
            "title": "Country notes",
            "paragraphs": [
              "Arrival notice practices are similar worldwide, but customs requirements differ. In ports such as Jebel Ali, Jeddah, Nhava Sheva, Port Klang and Singapore, preparing documents before arrival reduces dwell time."
            ]
          }
        ]
      },
      {
        "id": "why-it-matters",
        "title": "Why an Arrival Notice matters",
        "paragraphs": [
          "It triggers key steps in the import process. Acting quickly protects you from storage and demurrage."
        ]
      },
      {
        "id": "example",
        "title": "Arrival Notice example",
        "paragraphs": [
          "A consignee receives an arrival notice five days before the vessel arrives. It appoints its customs broker, pays destination charges, receives the delivery order and arranges trucking so the container is collected on time."
        ]
      },
      {
        "id": "key-points",
        "title": "Key points to remember",
        "bullets": [
          "Notifies the consignee that cargo is arriving.",
          "Lists charges and release instructions.",
          "Start clearance as soon as you receive it.",
          "Check the last free day.",
          "Different from the delivery order.",
          "Verify details and notify your forwarder of errors."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What is an arrival notice?",
        "answer": "A notification that cargo is about to arrive."
      },
      {
        "question": "Who sends it?",
        "answer": "The carrier or the forwarder's destination agent."
      },
      {
        "question": "What should I do with it?",
        "answer": "Prepare clearance, pay charges and get a delivery order."
      },
      {
        "question": "Is it the same as a delivery order?",
        "answer": "No. The delivery order authorises release."
      },
      {
        "question": "What if I do not receive one?",
        "answer": "Contact your forwarder or carrier."
      }
    ],
    "related": [
      "Delivery Order (D/O)",
      "Demurrage",
      "Free Time",
      "Last Free Day (LFD)",
      "Customs Clearance",
      "Notify Party"
    ],
    "cta": "Want help planning clearance and delivery before your cargo arrives? Contact Saudex Global."
  },
  "asean-trade-in-goods-agreement-atiga": {
    "eyebrow": "Freight glossary",
    "title": "ATIGA (ASEAN Trade in Goods Agreement): Tariffs, Form D, Rules of Origin and How to Claim Benefits | Saudex Global",
    "metaDescription": "ATIGA is ASEAN's agreement on trade in goods, reducing tariffs among member countries. Learn how ATIGA works, the origin rules, Form D, how to claim preferential tariffs and common mistakes.",
    "summary": "The ASEAN Trade in Goods Agreement (ATIGA) is the agreement that governs trade in goods among ASEAN member states, including tariff reduction, rules of origin and trade facilitation.",
    "sections": [
      {
        "id": "definition",
        "title": "What is ATIGA?",
        "paragraphs": [
          "ATIGA was signed in 2009 and entered into force in 2010. It brought together earlier ASEAN trade arrangements into one comprehensive agreement. Among the original ASEAN members, duties on the large majority of goods have been reduced to zero, with later timelines for some newer members. ASEAN membership has expanded recently, so check the status of newer members for each agreement."
        ]
      },
      {
        "id": "how-it-works",
        "title": "How ATIGA works",
        "subsections": [
          {
            "title": "Tariffs",
            "paragraphs": [
              "Preferential rates under ATIGA apply to goods that qualify as originating in an ASEAN member state. Rates differ by country and product, so check the importing country's tariff schedule under ATIGA."
            ]
          },
          {
            "title": "Rules of origin",
            "paragraphs": [
              "Goods must qualify under ATIGA rules of origin. The general rule offers a choice between:",
              "Some products have product-specific rules. Other features include cumulation, where ASEAN materials count as local, and tolerance rules for small amounts of non-originating materials. Direct consignment rules require that goods move directly between member states, with allowances for transit and, in some cases, back-to-back certificates issued by an intermediate member."
            ],
            "bullets": [
              "Regional value content (RVC): at least 40% of the value must originate in ASEAN, or",
              "Change in tariff classification (CTC): non-originating materials must be transformed so the product changes tariff heading."
            ]
          },
          {
            "title": "Form D",
            "paragraphs": [
              "The proof of origin is Form D, issued by the authority in the exporting country and increasingly exchanged electronically."
            ]
          },
          {
            "title": "Step by step: claiming ATIGA benefits",
            "steps": [
              "Classify the product under the HS (AHTN) code.",
              "Check the ATIGA tariff rate in the importing country.",
              "Check that the goods meet the rules of origin.",
              "Apply for Form D in the exporting country, with cost and supplier records.",
              "Send the Form D, or data, to the importer.",
              "The importer claims the preferential rate at customs.",
              "Keep records, because customs can verify later."
            ]
          },
          {
            "title": "Country notes",
            "paragraphs": [
              "ATIGA is important for trade between Singapore, Malaysia, Indonesia, Thailand, Vietnam, the Philippines and others. It is often combined with RCEP and other agreements, so compare which gives the best rate and has the easiest rules for your product."
            ]
          }
        ]
      },
      {
        "id": "why-it-matters",
        "title": "Why ATIGA matters",
        "paragraphs": [
          "Preferential tariffs can significantly reduce landed cost and improve competitiveness in the ASEAN market of hundreds of millions of consumers. Documentation must be accurate to avoid losing the preference."
        ]
      },
      {
        "id": "example",
        "title": "ATIGA example",
        "paragraphs": [
          "A Malaysian manufacturer ships goods to Thailand. The goods meet the 40% RVC rule, the manufacturer obtains Form D, and the Thai importer claims the ATIGA rate at customs."
        ]
      },
      {
        "id": "key-points",
        "title": "Key points to remember",
        "bullets": [
          "ASEAN agreement on trade in goods.",
          "Preferential tariffs for ASEAN-origin goods.",
          "General origin rule: 40% RVC or change in tariff heading.",
          "Proof of origin is Form D.",
          "Check member-specific schedules and timelines.",
          "Compare with RCEP and other agreements."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What is ATIGA?",
        "answer": "ASEAN's agreement on trade in goods."
      },
      {
        "question": "What is the ATIGA origin rule?",
        "answer": "Generally 40% regional value content or a change in tariff classification."
      },
      {
        "question": "What document do I need?",
        "answer": "Form D."
      },
      {
        "question": "Is ATIGA the same as RCEP?",
        "answer": "No. ATIGA is among ASEAN members; RCEP includes additional partners."
      },
      {
        "question": "Do all goods qualify?",
        "answer": "Only goods that meet the origin rules."
      }
    ],
    "related": [
      "Form D",
      "Rules of Origin",
      "Preferential Duty",
      "Regional Comprehensive Economic Partnership (RCEP)",
      "ASEAN Harmonised Tariff Nomenclature (AHTN)",
      "Free Trade Agreement (FTA)"
    ],
    "cta": "Trading within ASEAN and want to use preferential tariffs? Contact Saudex Global."
  },
  "asean-single-window-asw": {
    "eyebrow": "Freight glossary",
    "title": "ASEAN Single Window (ASW): What It Is, How e-Form D Exchange Works and Why It Matters for Traders | Saudex Global",
    "metaDescription": "The ASEAN Single Window connects national single windows to exchange trade documents electronically. Learn how ASW works, e-Form D exchange, the link to TradeNet and uCustoms, and what it means for exporters and importers.",
    "summary": "The ASEAN Single Window (ASW) is a regional initiative that links member countries' national single windows so that trade documents can be exchanged electronically between customs and other agencies.",
    "sections": [
      {
        "id": "definition",
        "title": "What is the ASEAN Single Window?",
        "paragraphs": [
          "Each ASEAN member operates its own national single window, such as TradeNet and the Networked Trade Platform in Singapore and uCustoms and the National Single Window in Malaysia. The ASW connects these systems so that data, such as certificates of origin, can move securely from the exporting country's authority to the importing country's customs."
        ]
      },
      {
        "id": "how-it-works",
        "title": "How the ASEAN Single Window works",
        "subsections": [
          {
            "title": "What is exchanged",
            "bullets": [
              "e-Form D: the electronic certificate of origin under ATIGA.",
              "Customs declaration data: for example, through the ASEAN Customs Declaration Document in some arrangements.",
              "Other e-documents: such as sanitary and phytosanitary certificates, as systems develop."
            ]
          },
          {
            "title": "Step by step: e-Form D",
            "steps": [
              "The exporter applies for Form D through the national system in the exporting country.",
              "The issuing authority approves it and sends the data through the ASW.",
              "The importing country's customs receives the e-Form D electronically.",
              "The importer claims the preferential tariff, and customs checks the data."
            ]
          },
          {
            "title": "Benefits",
            "bullets": [
              "Less paper and faster processing",
              "Lower risk of forged documents",
              "Easier tracking and verification",
              "Reduced time and cost for exporters and importers"
            ]
          },
          {
            "title": "Limits",
            "bullets": [
              "Not every document type is exchanged across all countries.",
              "Systems develop at different speeds.",
              "Traders still use their national systems, not the ASW directly."
            ]
          },
          {
            "title": "Country notes",
            "paragraphs": [
              "The ASW covers the ASEAN region of hundreds of millions of consumers. For companies trading between Singapore, Malaysia, Indonesia, Thailand, Vietnam and others, e-Form D exchange can speed up clearance. Check which document types and countries are live for your route."
            ]
          }
        ]
      },
      {
        "id": "why-it-matters",
        "title": "Why the ASEAN Single Window matters",
        "paragraphs": [
          "It supports regional trade facilitation, and it matters for companies that rely on preferential tariffs and fast clearance. Accurate data entered into the national system is essential, because errors carry through the exchange."
        ]
      },
      {
        "id": "example",
        "title": "ASEAN Single Window example",
        "paragraphs": [
          "An exporter in Singapore applies for an e-Form D through the national system. The data is sent through the ASW to Indonesian customs, and the importer uses it to claim the ATIGA rate without needing a paper original."
        ]
      },
      {
        "id": "key-points",
        "title": "Key points to remember",
        "bullets": [
          "Connects national single windows within ASEAN.",
          "Used for e-Form D and other e-documents.",
          "Traders use national systems, not the ASW directly.",
          "Reduces paper, time and fraud.",
          "Coverage varies by country and document.",
          "Accurate data is essential."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What is the ASEAN Single Window?",
        "answer": "A regional system linking national single windows."
      },
      {
        "question": "Do traders log in to the ASW?",
        "answer": "Usually they use their national system."
      },
      {
        "question": "What is e-Form D?",
        "answer": "The electronic version of the ATIGA certificate of origin."
      },
      {
        "question": "Does ASW replace customs declarations?",
        "answer": "No. It exchanges certain documents and data."
      },
      {
        "question": "Are all ASEAN countries connected?",
        "answer": "Check the current status for your route."
      }
    ],
    "related": [
      "National Single Window",
      "TradeNet",
      "uCustoms",
      "Form D"
    ],
    "cta": "Want help using e-Form D and ASEAN preferences? Contact Saudex Global."
  },
  "asean-harmonised-tariff-nomenclature-ahtn": {
    "eyebrow": "Freight glossary",
    "title": "AHTN (ASEAN Harmonised Tariff Nomenclature): 8-Digit Codes, How to Find Yours and Why It Matters for Form D | Saudex Global",
    "metaDescription": "AHTN is ASEAN's common 8-digit tariff classification built on the HS. Learn how AHTN codes work, how they relate to national tariffs, how to find your code and why they must match your Form D.",
    "summary": "The ASEAN Harmonised Tariff Nomenclature (AHTN) is the common tariff classification used by ASEAN member states, built on the international Harmonized System and extended to eight digits.",
    "sections": [
      {
        "id": "definition",
        "title": "What is the ASEAN Harmonised Tariff Nomenclature (AHTN)?",
        "paragraphs": [
          "The AHTN uses the 6-digit HS code and adds two ASEAN-level digits. This gives member states a common 8-digit structure for tariff lines, which supports consistent classification and tariff commitments under ATIGA. Individual countries may add further digits for their own tariff or statistical needs."
        ]
      },
      {
        "id": "how-it-works",
        "title": "How the ASEAN Harmonised Tariff Nomenclature (AHTN) works",
        "subsections": [
          {
            "title": "Structure",
            "bullets": [
              "Digits 1 to 6: international HS.",
              "Digits 7 and 8: ASEAN level, defined in the AHTN.",
              "Additional digits: national tariff lines, where used."
            ]
          },
          {
            "title": "Updates",
            "paragraphs": [
              "The AHTN is updated when the HS is amended, which happens periodically. When a new HS edition takes effect, a matching AHTN version is introduced. Use the version in force at the time of shipment."
            ]
          },
          {
            "title": "How to find your AHTN code",
            "steps": [
              "Describe the product precisely, including material, function and use.",
              "Find the HS heading and subheading.",
              "Look up the AHTN line in the AHTN or in the importing country's tariff.",
              "Check any national extension of the code.",
              "Confirm with your customs broker if unsure."
            ]
          },
          {
            "title": "Why codes must match",
            "paragraphs": [
              "For preferential claims under ATIGA, the HS or AHTN code on the commercial invoice, Form D and customs declaration should be consistent. Differences can cause questions or rejection of the claim."
            ]
          },
          {
            "title": "Country notes",
            "paragraphs": [
              "Singapore, Malaysia, Indonesia, Thailand, Vietnam, the Philippines and other members use the AHTN as the base for their tariffs, though national details differ. Importers and exporters should check the tariff of the importing country."
            ]
          }
        ]
      },
      {
        "id": "why-it-matters",
        "title": "Why the ASEAN Harmonised Tariff Nomenclature (AHTN) matters",
        "paragraphs": [
          "The code determines the duty rate, permits and eligibility for preferential tariffs. Misclassification can lead to penalties or loss of preference."
        ]
      },
      {
        "id": "example",
        "title": "AHTN example",
        "paragraphs": [
          "A manufacturer classifies its product under an AHTN code and uses it consistently on the invoice and Form D. The importer's customs agent confirms the national tariff line and claims the ATIGA rate."
        ]
      },
      {
        "id": "key-points",
        "title": "Key points to remember",
        "bullets": [
          "ASEAN's common 8-digit tariff classification.",
          "Built on the 6-digit HS.",
          "Countries may add national digits.",
          "Updated with each HS edition.",
          "Keep codes consistent across documents.",
          "Seek advice for complex goods."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What is AHTN?",
        "answer": "ASEAN's common tariff classification."
      },
      {
        "question": "How many digits is AHTN?",
        "answer": "Eight, with national extensions in some countries."
      },
      {
        "question": "Is AHTN the same as the HS code?",
        "answer": "It starts with the HS and adds ASEAN digits."
      },
      {
        "question": "Why does AHTN matter for Form D?",
        "answer": "The code must be consistent to support the preferential claim."
      },
      {
        "question": "How often does it change?",
        "answer": "When the HS is updated."
      }
    ],
    "related": [
      "Harmonized System Code (HS Code)",
      "Form D",
      "Harmonized Tariff Schedule (HTS)",
      "Duty and Tariff"
    ],
    "cta": "Need help classifying goods for ASEAN markets? Contact Saudex Global."
  },
  "ad-valorem-duty": {
    "eyebrow": "Freight glossary",
    "title": "Ad Valorem Duty: Meaning, Formula, Examples and Ad Valorem vs Specific Duty | Saudex Global",
    "metaDescription": "Ad valorem duty is a customs duty charged as a percentage of the value of imported goods. Learn the formula, how customs value is set, ad valorem vs specific and compound duty, and how to reduce duty legally.",
    "summary": "Ad valorem duty is a customs duty charged as a percentage of the customs value of imported goods.",
    "sections": [
      {
        "id": "definition",
        "title": "What is Ad Valorem Duty?",
        "paragraphs": [
          "\"Ad valorem\" is Latin for \"according to value\". If the duty rate is 10%, the duty payable is 10% of the value declared to customs. It is the most common type of customs duty worldwide, and it appears on customs declarations, duty assessments and landed cost sheets."
        ]
      },
      {
        "id": "how-it-works",
        "title": "How Ad Valorem Duty works",
        "subsections": [
          {
            "title": "The formula"
          },
          {
            "title": "Ad valorem duty = customs value × duty rate",
            "paragraphs": [
              "What is the customs value? Most countries follow the WTO Customs Valuation Agreement, where the main method is the transaction value, which is the price actually paid or payable for the goods, adjusted for certain costs. Depending on the country, the value for duty may be:"
            ],
            "bullets": [
              "CIF value: cost, insurance and freight to the port of import, used in Singapore for GST, Malaysia, India, much of Asia and the Gulf.",
              "FOB value: used by some countries, including the United States, which generally excludes international freight and insurance from the dutiable value."
            ]
          },
          {
            "title": "Step by step",
            "steps": [
              "Classify the goods under the correct HS code to find the duty rate.",
              "Determine the customs value using the valuation rules.",
              "Convert the value to local currency at the rate customs requires.",
              "Multiply the value by the duty rate.",
              "Add other taxes, such as VAT, GST or sales tax, which are often calculated on value plus duty."
            ]
          },
          {
            "title": "Ad valorem vs other duty types",
            "bullets": [
              "Specific duty: a fixed amount per unit, such as per kilogram or litre.",
              "Compound or mixed duty: a percentage plus a specific amount.",
              "Additional duties: anti-dumping, countervailing or safeguard duties, which are added on top for specific goods."
            ]
          }
        ]
      },
      {
        "id": "example",
        "title": "Worked example",
        "paragraphs": [
          "Goods have an invoice value of USD 20,000. Freight and insurance are USD 1,000, so the CIF value is USD 21,000. At a 10% duty rate, duty is USD 2,100. If the country charges sales tax at 10% on value plus duty, tax is 10% × (21,000 + 2,100) = USD 2,310."
        ],
        "subsections": [
          {
            "title": "Country notes",
            "bullets": [
              "Singapore: most goods are not subject to customs duty, but dutiable goods and GST apply.",
              "Malaysia: import duty is based on the tariff, and sales tax is calculated on CIF plus duty.",
              "India: basic customs duty is usually ad valorem, with IGST charged on the assessable value plus duty.",
              "United States: duty is generally ad valorem on the transaction value (FOB basis), based on the Harmonized Tariff Schedule.",
              "Gulf countries: the GCC has a common external tariff framework, with many goods at standard rates, though exceptions apply."
            ],
            "paragraphs": [
              "Rates and rules change, so check the tariff of the importing country."
            ]
          }
        ]
      },
      {
        "id": "why-it-matters",
        "title": "Why Ad Valorem Duty matters",
        "paragraphs": [
          "Because duty rises with value, the declared value and the classification have a direct effect on cost. Undervaluation or misclassification can lead to penalties, back duty and audits. Preferential rates under trade agreements can reduce ad valorem duty for qualifying goods."
        ]
      },
      {
        "id": "example",
        "title": "Ad Valorem Duty example",
        "paragraphs": [
          "An importer brings in goods with a CIF value of USD 50,000. The tariff rate is 5%, so duty is USD 2,500. The importer presents a certificate of origin and qualifies for a 0% preferential rate, reducing duty to zero."
        ]
      },
      {
        "id": "key-points",
        "title": "Key points to remember",
        "bullets": [
          "A percentage of customs value.",
          "Value basis (CIF or FOB) differs by country.",
          "Classification decides the rate.",
          "Other taxes may be charged on value plus duty.",
          "Preferential rates can reduce it.",
          "Declare value and classification accurately."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What does ad valorem mean?",
        "answer": "According to value."
      },
      {
        "question": "What is the difference between ad valorem and specific duty?",
        "answer": "Ad valorem is a percentage of value; specific duty is a fixed amount per unit."
      },
      {
        "question": "How do I calculate ad valorem duty?",
        "answer": "Multiply the customs value by the duty rate."
      },
      {
        "question": "Is VAT or GST ad valorem?",
        "answer": "Yes, but it is a tax and not customs duty."
      },
      {
        "question": "Can I reduce ad valorem duty?",
        "answer": "Yes, by correct classification, preferential origin and relief schemes."
      }
    ],
    "related": [
      "Duty and Tariff",
      "Customs Valuation",
      "Harmonized System Code (HS Code)",
      "Preferential Duty",
      "Landed Cost",
      "Rules of Origin"
    ],
    "cta": "Need help estimating duty and landed cost for imports into Singapore, Malaysia, India, the Gulf or the US? Contact Saudex Global."
  },
  "automated-manifest-system-ams": {
    "eyebrow": "Freight glossary",
    "title": "AMS (Automated Manifest System): US Cargo Manifest Filing, Deadlines, Fees and AMS vs ISF | Saudex Global",
    "metaDescription": "AMS is the US CBP system through which carriers and NVOCCs file cargo manifest data. Learn who files, the deadline, why forwarders charge an AMS fee, and how AMS differs from ISF.",
    "summary": "The Automated Manifest System (AMS) is the electronic system through which carriers and NVOCCs file cargo manifest data with US Customs and Border Protection.",
    "sections": [
      {
        "id": "definition",
        "title": "What is the Automated Manifest System (AMS)?",
        "paragraphs": [
          "Under US advance cargo rules, carriers must send manifest information to CBP before cargo is loaded abroad. AMS handles that transmission. Its functions now sit within CBP's Automated Commercial Environment (ACE). Forwarders and NVOCCs that issue house bills of lading also file house-level data."
        ]
      },
      {
        "id": "how-it-works",
        "title": "How the Automated Manifest System (AMS) works",
        "subsections": [
          {
            "title": "Who files",
            "bullets": [
              "Ocean carriers: file the master bill of lading data.",
              "NVOCCs and consolidators: file house bill of lading data."
            ]
          },
          {
            "title": "Deadline",
            "paragraphs": [
              "For containerised ocean cargo, the manifest data is generally due at least 24 hours before the cargo is loaded at the foreign port."
            ]
          },
          {
            "title": "Data filed",
            "bullets": [
              "Shipper, consignee and notify party",
              "Cargo description, weight and quantity",
              "Container and seal numbers",
              "Bill of lading numbers and routing"
            ]
          },
          {
            "title": "Step by step",
            "steps": [
              "The shipper gives accurate cargo and party details to the forwarder or carrier.",
              "The carrier or NVOCC files the manifest data before loading.",
              "CBP screens the data and may issue holds or \"do not load\" notices.",
              "The vessel sails, and arrival notices follow.",
              "On arrival, the importer or broker files entry for customs clearance."
            ]
          },
          {
            "title": "AMS fee",
            "paragraphs": [
              "Many forwarders and carriers charge a fee per bill of lading for AMS filing, shown as a line on freight quotes or invoices."
            ]
          },
          {
            "title": "AMS vs ISF",
            "bullets": [
              "AMS: filed by the carrier or NVOCC about the cargo.",
              "ISF: filed by the importer or broker about the supply chain parties."
            ],
            "paragraphs": [
              "Both are needed for ocean cargo to the US."
            ]
          },
          {
            "title": "Country notes",
            "paragraphs": [
              "Shippers from Asia, the Gulf and India sending cargo to US ports should ensure the consignee and cargo details on the bill of lading are accurate and complete, because errors can lead to holds and penalties."
            ]
          }
        ]
      },
      {
        "id": "why-it-matters",
        "title": "Why the Automated Manifest System (AMS) matters",
        "paragraphs": [
          "Without proper AMS filing, cargo may not be loaded, or may be delayed on arrival. Vague descriptions such as \"general cargo\" can trigger queries. Clear descriptions and accurate consignee details help avoid problems."
        ]
      },
      {
        "id": "example",
        "title": "Automated Manifest System (AMS) example",
        "paragraphs": [
          "A forwarder issues house bills for an LCL shipment to Los Angeles. The NVOCC files AMS data before loading, including cargo descriptions and consignee details, and the container is cleared to load."
        ]
      },
      {
        "id": "key-points",
        "title": "Key points to remember",
        "bullets": [
          "Carrier and NVOCC manifest filing for US-bound ocean cargo.",
          "Due before loading at the foreign port.",
          "Different from ISF, which the importer files.",
          "A fee per bill of lading is common.",
          "Cargo descriptions must be specific.",
          "Part of the CBP ACE environment."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What is AMS?",
        "answer": "The system for filing manifest data with US CBP."
      },
      {
        "question": "Who files AMS?",
        "answer": "Carriers and NVOCCs."
      },
      {
        "question": "What is the difference between AMS and ISF?",
        "answer": "AMS is the carrier's manifest; ISF is the importer's filing."
      },
      {
        "question": "Why is there an AMS fee?",
        "answer": "It covers the cost of filing for each bill of lading."
      },
      {
        "question": "Is AMS required for air cargo?",
        "answer": "Air cargo has its own advance data rules."
      }
    ],
    "related": [
      "Importer Security Filing (ISF)",
      "Automated Commercial Environment (ACE)",
      "Manifest",
      "Non-Vessel Operating Common Carrier (NVOCC)"
    ],
    "cta": "Shipping LCL or FCL to the US? Contact Saudex Global for compliant bills of lading and filings."
  },
  "automated-commercial-environment-ace": {
    "eyebrow": "Freight glossary",
    "title": "ACE (Automated Commercial Environment): US Customs Portal, Reports and What Importers Need to Know | Saudex Global",
    "metaDescription": "ACE is US Customs and Border Protection's system for import and export filings. Learn what ACE does, who uses it, how the ACE Portal and reports help importers, and how it links to other US agencies.",
    "summary": "The Automated Commercial Environment (ACE) is the US Customs and Border Protection system through which trade data for imports and exports is filed and processed.",
    "sections": [
      {
        "id": "definition",
        "title": "What is the Automated Commercial Environment (ACE)?",
        "paragraphs": [
          "ACE is the main US electronic system for customs entries, entry summaries, manifests and related filings. It acts as the single window between traders and the US government, linking CBP with other agencies that regulate imports and exports."
        ]
      },
      {
        "id": "how-it-works",
        "title": "How the Automated Commercial Environment (ACE) works",
        "subsections": [
          {
            "title": "What is filed in ACE",
            "bullets": [
              "Entries and entry summaries",
              "Cargo manifests and advance data",
              "Importer security filings",
              "Reports and data on shipments and duties",
              "Data for other government agencies, such as those regulating food, health or agriculture"
            ]
          },
          {
            "title": "Who uses it",
            "bullets": [
              "Customs brokers: file entries on behalf of importers.",
              "Importers of record: use the ACE Portal for reports, duty statements and compliance data.",
              "Carriers and NVOCCs: file manifest data.",
              "Government agencies: receive and review data."
            ]
          },
          {
            "title": "Benefits for importers",
            "bullets": [
              "Access to reports and data about your imports",
              "Monthly statements for duty payment",
              "Visibility into entry status and holds",
              "Single filing for multiple agencies"
            ]
          },
          {
            "title": "Step by step: setting up",
            "steps": [
              "The importer obtains an importer number and a customs bond.",
              "The importer appoints a customs broker and gives it a power of attorney.",
              "The importer can request access to the ACE Portal for reporting.",
              "The broker files entries, and the importer monitors data and statements."
            ]
          },
          {
            "title": "Country notes",
            "paragraphs": [
              "Foreign exporters do not normally file in ACE themselves. Their US importers or brokers do. However, exporters benefit from understanding the data required, such as accurate HS codes, values and origin, to support smooth clearance."
            ]
          }
        ]
      },
      {
        "id": "why-it-matters",
        "title": "Why the Automated Commercial Environment (ACE) matters",
        "paragraphs": [
          "Accurate data in ACE supports quick clearance and compliance. Importers can use ACE reports to check duty payments, spot errors and prepare for audits."
        ]
      },
      {
        "id": "example",
        "title": "Automated Commercial Environment (ACE) example",
        "paragraphs": [
          "A US importer's broker files an entry in ACE for a container from Singapore. The importer uses the ACE Portal to run a report on its imports and check duty paid."
        ]
      },
      {
        "id": "key-points",
        "title": "Key points to remember",
        "bullets": [
          "The main US customs filing system.",
          "Used by brokers, importers and carriers.",
          "Single window for multiple agencies.",
          "ACE Portal reports help compliance.",
          "Foreign suppliers support by providing accurate data.",
          "Requires importer number and bond."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What is ACE?",
        "answer": "The US customs system for filing trade data."
      },
      {
        "question": "Who files in ACE?",
        "answer": "Brokers, importers and carriers."
      },
      {
        "question": "Do foreign exporters file in ACE?",
        "answer": "Usually not; their US importers or brokers do."
      },
      {
        "question": "What is the ACE Portal?",
        "answer": "A web portal for importers and others to access reports and data."
      },
      {
        "question": "Is ACE the same as AMS?",
        "answer": "AMS functions are part of ACE."
      }
    ],
    "related": [
      "Automated Manifest System (AMS)",
      "Importer Security Filing (ISF)",
      "Entry Summary (CBP Form 7501)",
      "Customs Broker",
      "Partner Government Agency (PGA)"
    ],
    "cta": "Supplying customers in the US? Contact Saudex Global for help with documents and compliance."
  },
  "automated-export-system-aes": {
    "eyebrow": "Freight glossary",
    "title": "AES (Automated Export System): EEI Filing, ITN, Thresholds and Deadlines for US Exporters | Saudex Global",
    "metaDescription": "AES is the US system for filing Electronic Export Information (EEI) for goods leaving the United States. Learn who files, when EEI is required, the ITN, typical deadlines and common mistakes.",
    "summary": "The Automated Export System (AES) is the US system for filing Electronic Export Information (EEI) for goods leaving the United States.",
    "sections": [
      {
        "id": "definition",
        "title": "What is the Automated Export System (AES)?",
        "paragraphs": [
          "AES lets exporters or their agents submit export data electronically to US authorities. The data supports export controls and trade statistics. After the filing is accepted, the filer receives an Internal Transaction Number (ITN), which is proof of filing and is often needed by carriers."
        ]
      },
      {
        "id": "how-it-works",
        "title": "How the Automated Export System (AES) works",
        "subsections": [
          {
            "title": "Who files",
            "paragraphs": [
              "The US principal party in interest (the exporter) or an authorised agent, such as a freight forwarder, files the EEI."
            ]
          },
          {
            "title": "When EEI is required"
          },
          {
            "title": "Generally:",
            "bullets": [
              "When the value of goods under a single tariff number exceeds a set threshold (commonly USD 2,500).",
              "When an export licence is required.",
              "For certain destinations and goods, regardless of value."
            ],
            "paragraphs": [
              "Exemptions exist, so check the rules for your shipment."
            ]
          },
          {
            "title": "Typical deadlines"
          },
          {
            "title": "The EEI must be filed before the goods are exported. Typical timeframes are:",
            "bullets": [
              "Ocean (containerised): 24 hours before loading.",
              "Air: no later than two hours before departure.",
              "Truck: one hour before arrival at the border.",
              "Rail: two hours before the train arrives at the border."
            ]
          },
          {
            "title": "Information required",
            "bullets": [
              "Exporter and consignee details",
              "Description, quantity and value of goods",
              "Schedule B or HS number",
              "Export licence details where relevant",
              "Transport details and destination"
            ]
          },
          {
            "title": "Step by step",
            "steps": [
              "The exporter classifies goods and checks licence requirements.",
              "The exporter or agent prepares the EEI.",
              "The EEI is submitted in AES before export.",
              "The system issues an ITN.",
              "The ITN is given to the carrier or shown on shipping documents.",
              "Records are kept for the required period."
            ]
          },
          {
            "title": "Country notes",
            "paragraphs": [
              "Overseas buyers of US-origin goods, such as importers in Singapore, Malaysia, India and the Gulf, may be asked to supply end-use details and consignee data for export compliance. Strategic goods and technology may need licences from US authorities."
            ]
          }
        ]
      },
      {
        "id": "why-it-matters",
        "title": "Why the Automated Export System (AES) matters",
        "paragraphs": [
          "Incorrect or late EEI filing can lead to penalties and delays. It also affects compliance with export controls and sanctions."
        ]
      },
      {
        "id": "example",
        "title": "Automated Export System (AES) example",
        "paragraphs": [
          "A US exporter ships equipment to Singapore. Its forwarder files the EEI, receives the ITN and gives it to the carrier before the cargo is loaded."
        ]
      },
      {
        "id": "key-points",
        "title": "Key points to remember",
        "bullets": [
          "US export filing system for EEI.",
          "ITN is proof of filing.",
          "Thresholds and exemptions apply; licences may be needed.",
          "File before export, within typical deadlines.",
          "Accuracy matters for compliance.",
          "Keep records."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What is AES?",
        "answer": "The US system for filing export information."
      },
      {
        "question": "What is an ITN?",
        "answer": "The number issued when an EEI filing is accepted."
      },
      {
        "question": "Who files EEI?",
        "answer": "The exporter or its authorised agent."
      },
      {
        "question": "Is EEI always required?",
        "answer": "Not always; thresholds, destinations and goods matter."
      },
      {
        "question": "Do I need AES to ship to Singapore?",
        "answer": "Depends on value, goods and licence requirements."
      }
    ],
    "related": [
      "Internal Transaction Number (ITN)",
      "Export Declaration",
      "Export License (Export Permit)",
      "Strategic Goods Control",
      "Trade Compliance"
    ],
    "cta": "Sourcing goods from the US or exporting to Asia and the Gulf? Contact Saudex Global for documentation support."
  },
  "antidumping-and-countervailing-duties-ad-cvd": {
    "eyebrow": "Freight glossary",
    "title": "Antidumping and Countervailing Duties (AD/CVD): What They Are, How They Work and How to Check Your Product | Saudex Global",
    "metaDescription": "AD/CVD are extra duties on imports sold below fair value or benefiting from subsidies. Learn how investigations work, cash deposits, scope rulings, who pays and how importers can check if their product is covered.",
    "summary": "Antidumping and countervailing duties (AD/CVD) are additional import duties applied to goods sold at less than fair value or benefiting from foreign government subsidies, and found to harm domestic industry.",
    "sections": [
      {
        "id": "definition",
        "title": "What are Antidumping and Countervailing Duties (AD/CVD)?",
        "bullets": [
          "Antidumping (AD) duties: apply when goods are sold in the importing country at prices below fair value, for example below the price in the home market or below cost.",
          "Countervailing (CVD) duties: apply to offset subsidies that foreign governments give to producers or exporters."
        ],
        "paragraphs": [
          "They are applied after an investigation shows that imports are harming or threatening a domestic industry. Many countries, including the United States, the EU, India and others, use these measures."
        ]
      },
      {
        "id": "how-it-works",
        "title": "How Antidumping and Countervailing Duties (AD/CVD) work",
        "subsections": [
          {
            "title": "Process in outline",
            "steps": [
              "A domestic industry files a petition.",
              "Authorities investigate dumping or subsidies and injury.",
              "Preliminary duties may be applied during the investigation.",
              "Final determinations set duty rates for named producers and an \"all others\" rate.",
              "Duties are collected as cash deposits on imports.",
              "Rates are reviewed periodically, and final amounts may differ from deposits."
            ]
          },
          {
            "title": "Key features",
            "bullets": [
              "Product-specific: the order describes the product covered, called the scope.",
              "Producer-specific rates: different companies may have different rates.",
              "Additional to normal duty: AD/CVD are added on top of regular customs duty.",
              "Importer pays: the importer of record pays the cash deposits.",
              "Possible retroactive adjustments: final duties can be higher or lower than deposits."
            ]
          },
          {
            "title": "How to check if your product is covered",
            "steps": [
              "Identify the exact product, HS code, materials and producer.",
              "Search the authority's list of AD/CVD orders for your product and country.",
              "Read the scope of the order, because it may include goods under different HS codes.",
              "Check the rate for your producer or exporter.",
              "Ask for a scope ruling if unsure.",
              "Check again regularly, because orders change."
            ]
          },
          {
            "title": "Country notes",
            "paragraphs": [
              "Many AD/CVD cases involve products such as steel, aluminium, chemicals and certain consumer goods from Asia. Exporters in Asia, India and the Gulf should check whether their products are covered by orders in their target markets before quoting prices, especially DDP."
            ]
          }
        ]
      },
      {
        "id": "why-it-matters",
        "title": "Why Antidumping and Countervailing Duties (AD/CVD) matter",
        "paragraphs": [
          "Rates can be very high and can make a product uncompetitive. Importers who find out after shipment can face large unexpected bills. Early checks protect margin."
        ]
      },
      {
        "id": "example",
        "title": "Antidumping and Countervailing Duties (AD/CVD) example",
        "paragraphs": [
          "An importer plans to buy steel products from an overseas supplier. It checks and finds that the product is covered by an order, with a cash deposit rate for that producer. It adds the duty to its landed cost and renegotiates the price."
        ]
      },
      {
        "id": "key-points",
        "title": "Key points to remember",
        "bullets": [
          "Extra duties on dumped or subsidised imports.",
          "Applied after investigation, on top of regular duty.",
          "Producer-specific rates and cash deposits.",
          "Scope matters; check carefully.",
          "Importer of record pays.",
          "Check before ordering and monitor changes."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What is antidumping duty?",
        "answer": "A duty on imports sold below fair value that harm domestic industry."
      },
      {
        "question": "What is a countervailing duty?",
        "answer": "A duty to offset foreign subsidies."
      },
      {
        "question": "Who pays AD/CVD?",
        "answer": "The importer of record."
      },
      {
        "question": "How do I know if my product is covered?",
        "answer": "Check the orders and scope with the authority or your broker."
      },
      {
        "question": "Can rates change?",
        "answer": "Yes, after reviews."
      }
    ],
    "related": [
      "Duty and Tariff",
      "Harmonized Tariff Schedule (HTS)",
      "Rules of Origin",
      "Trade Compliance",
      "Landed Cost",
      "Importer of Record (IOR)"
    ],
    "cta": "Exporting steel, chemicals or other products that may face trade remedies? Contact Saudex Global to check before you ship."
  },
  "attestation-document-legalization": {
    "eyebrow": "Freight glossary",
    "title": "Attestation of Trade Documents for the Gulf: Process, Chamber of Commerce, Embassy and Apostille | Saudex Global",
    "metaDescription": "Attestation verifies commercial documents so they are accepted in another country. Learn the steps for certificate of origin and invoice attestation for GCC countries, chamber of commerce certification, embassy legalisation and the apostille alternative.",
    "summary": "Attestation, also called document legalisation, is the process of verifying the authenticity of a document so that it is accepted by authorities or banks in another country.",
    "sections": [
      {
        "id": "definition",
        "title": "What is Attestation (Document Legalization)?",
        "paragraphs": [
          "Some importing countries require commercial documents from the exporting country to be certified before they will accept them at customs or through banks. Attestation confirms that signatures, seals or the issuing authority are genuine. It is commonly required for trade with Gulf countries and some other markets. Typical documents include certificates of origin, commercial invoices, packing lists, health certificates, power of attorney and company documents."
        ]
      },
      {
        "id": "how-it-works",
        "title": "How Attestation (Document Legalization) works",
        "subsections": [
          {
            "title": "Common steps for commercial documents",
            "paragraphs": [
              "The exact process depends on the importing country and the type of document, but it often involves:"
            ],
            "steps": [
              "Prepare the document and make sure details match the shipment.",
              "Chamber of commerce certification: the chamber certifies the document, for example a certificate of origin or invoice.",
              "Ministry of foreign affairs authentication: for some documents or countries, this step confirms the chamber's signature or the document's authority.",
              "Embassy or consulate legalisation: the importing country's embassy legalises the document.",
              "Use at destination: the importer presents the attested document to customs, banks or authorities."
            ]
          },
          {
            "title": "Apostille as an alternative",
            "paragraphs": [
              "The Hague Apostille Convention replaces the chain of legalisation with a single certificate, the apostille, for public documents between member countries. Several Gulf and other countries have joined the Convention in recent years, and Singapore joined in 2021 for public documents. However, commercial documents such as invoices and certificates of origin are often still handled through chamber certification, and some importing countries still ask for embassy legalisation. Check the current rules for your destination."
            ]
          },
          {
            "title": "Country notes",
            "bullets": [
              "UAE and Saudi Arabia and other Gulf countries: buyers often ask for attested certificates of origin and invoices, and rules for specific products can differ.",
              "Singapore: chambers and authorised bodies certify commercial documents, and the Singapore Academy of Law handles apostilles for public documents.",
              "Other countries: requirements vary widely, so confirm with the importer or the embassy."
            ]
          },
          {
            "title": "Tips",
            "bullets": [
              "Confirm the exact attestation requirements with your buyer before shipping.",
              "Plan extra days, because multiple steps take time.",
              "Make sure names, addresses and descriptions match across documents.",
              "Do not change a document after attestation, which can invalidate it.",
              "Keep copies of all attested documents."
            ]
          }
        ]
      },
      {
        "id": "why-it-matters",
        "title": "Why Attestation matters",
        "paragraphs": [
          "Missing or incorrect attestation can stop customs clearance or payment under a letter of credit. It adds time and cost, so build it into your schedule and price. Working with a forwarder experienced in your destination market helps avoid errors."
        ]
      },
      {
        "id": "example",
        "title": "Attestation (Document Legalization) example",
        "paragraphs": [
          "An exporter in Singapore ships goods to a buyer in the Gulf who requires an attested certificate of origin and invoice. The exporter obtains chamber certification and any further authentication or legalisation required before sending the documents with the shipment."
        ]
      },
      {
        "id": "key-points",
        "title": "Key points to remember",
        "bullets": [
          "Verifies documents for use in another country.",
          "Common for certificates of origin and invoices in the Gulf.",
          "Steps include chamber certification and possibly ministry and embassy legalisation.",
          "An apostille may replace some steps for public documents.",
          "Requirements vary by country and document.",
          "Allow time and avoid changes after attestation."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What is attestation of documents?",
        "answer": "Certification that a document is genuine for use abroad."
      },
      {
        "question": "What is the difference between attestation and apostille?",
        "answer": "An apostille is a simplified certificate under the Hague Convention; attestation can involve several steps."
      },
      {
        "question": "Which documents need attestation for the Gulf?",
        "answer": "Often certificates of origin and invoices, but check the buyer's requirement."
      },
      {
        "question": "How long does attestation take?",
        "answer": "It depends on the number of steps and authorities."
      },
      {
        "question": "Can I do it myself?",
        "answer": "Yes, or through your forwarder or an attestation service."
      }
    ],
    "related": [
      "Certificate of Origin (CO)",
      "Commercial Invoice",
      "Consular Invoice",
      "Export Documentation",
      "No Objection Certificate (NOC)",
      "Certificate of Free Sale"
    ],
    "cta": "Exporting to the Gulf and need help with documents and attestation? Contact Saudex Global."
  },
  "air-freight": {
    "eyebrow": "Freight glossary",
    "title": "Air Freight: How It Works, Costs, Chargeable Weight and When to Use It | Saudex Global",
    "metaDescription": "Air freight moves cargo by aircraft for speed. Learn how rates are calculated from chargeable weight, the surcharges, documents, dangerous goods rules and when air beats ocean.",
    "summary": "Air freight is the transport of cargo by aircraft, used when speed matters more than cost, such as for urgent, high-value, perishable or time-sensitive goods.",
    "sections": [
      {
        "id": "definition",
        "title": "What is Air Freight?",
        "paragraphs": [
          "Air freight moves goods on cargo aircraft or in the belly hold of passenger flights. It is the fastest way to move cargo over long distances. Typical air cargo includes electronics, pharmaceuticals, fresh produce, fashion, spare parts and e-commerce parcels. Air freight is priced by weight and volume, and it costs more per kilogram than ocean freight, but it can reduce inventory and lead time."
        ]
      },
      {
        "id": "how-it-works",
        "title": "How Air Freight works",
        "subsections": [
          {
            "title": "The journey",
            "steps": [
              "Booking: the shipper or forwarder books space with an airline or its agent.",
              "Cargo acceptance: cargo is delivered to the airport or the airline's handler, weighed, measured and security screened.",
              "Documents: the air waybill and customs documents are prepared, and export clearance is completed.",
              "Flight: the cargo is built onto a ULD or loaded loose and flown, sometimes via a hub.",
              "Arrival: the cargo is received, and the consignee or its agent clears customs.",
              "Delivery: the cargo is collected or delivered to the final address."
            ]
          },
          {
            "title": "How air freight is priced",
            "paragraphs": [
              "Rates are quoted per kilogram on chargeable weight, which is the greater of the actual weight and the volumetric weight. Volumetric weight is usually calculated as length × width × height in centimetres divided by 6,000. Rates usually have weight breaks, where the rate per kilogram falls as the weight rises, and there is a minimum charge."
            ]
          },
          {
            "title": "Charges often include:",
            "bullets": [
              "Base air freight",
              "Fuel and security surcharges",
              "Airport and handling fees",
              "Documentation and customs clearance",
              "Pickup and delivery"
            ]
          },
          {
            "title": "Documents",
            "bullets": [
              "Air waybill (AWB), master and house",
              "Commercial invoice and packing list",
              "Export and import customs declarations",
              "Dangerous goods declaration, if applicable",
              "Certificates such as health, origin or conformity"
            ]
          },
          {
            "title": "Special cargo",
            "bullets": [
              "Dangerous goods: must follow the IATA Dangerous Goods Regulations.",
              "Perishables and pharma: need temperature control and quick handling.",
              "Valuable cargo: may need special security.",
              "Oversize cargo: needs freighter aircraft."
            ]
          }
        ]
      },
      {
        "id": "why-it-matters",
        "title": "Why Air Freight matters",
        "paragraphs": [
          "Air freight is expensive, so choosing it should be a deliberate decision. It works best when the value of speed is higher than the extra cost, for example to avoid stock-outs, serve urgent orders or move perishable goods. Packing efficiently reduces cost, because light but bulky cartons can be charged by volume. Liability is limited under the Montreal Convention unless a higher value is declared, so consider declaring value or insuring the cargo."
        ]
      },
      {
        "id": "example",
        "title": "Air Freight example",
        "paragraphs": [
          "A manufacturer in Singapore needs to send 150 kg of spare parts to Dubai urgently. The cartons measure 1.2 cubic metres, so the volumetric weight is about 200 kg, which becomes the chargeable weight. The forwarder books a flight, prepares the air waybill and files customs documents. The parts arrive within days."
        ]
      },
      {
        "id": "key-points",
        "title": "Key points to remember",
        "bullets": [
          "Fast but costly; priced on chargeable weight.",
          "Volumetric weight is usually dimensions in cm divided by 6,000.",
          "Weight breaks and minimum charges apply.",
          "Dangerous goods follow IATA rules.",
          "The AWB is non-negotiable.",
          "Declare value or insure for higher protection."
        ]
      }
    ],
    "faqs": [
      {
        "question": "How is air freight calculated?",
        "answer": "Chargeable weight times the rate per kilogram, plus surcharges and fees."
      },
      {
        "question": "What is chargeable weight?",
        "answer": "The greater of actual weight and volumetric weight."
      },
      {
        "question": "How long does air freight take?",
        "answer": "Often a few days door to door, depending on route and clearance."
      },
      {
        "question": "What can't be shipped by air?",
        "answer": "Some dangerous goods and restricted items, depending on airline and country rules."
      },
      {
        "question": "Is air freight worth it?",
        "answer": "When speed or product value justify the extra cost."
      }
    ],
    "related": [
      "Air Waybill (AWB)",
      "Volumetric Weight (Dimensional Weight)",
      "Chargeable Weight",
      "ULD (Unit Load Device)",
      "IATA (International Air Transport Association)",
      "Montreal Convention"
    ]
  },
  "advance-payment": {
    "eyebrow": "Freight glossary",
    "title": "Advance Payment in International Trade: Meaning, Risks for Buyers and How to Protect Yourself | Saudex Global",
    "metaDescription": "Advance payment means the buyer pays before the seller ships. Learn how it works, typical terms like 30/70, the risks for buyers and safer alternatives such as escrow and inspection.",
    "summary": "Advance payment is a payment term in which the buyer pays part or all of the price before the seller ships the goods.",
    "sections": [
      {
        "id": "definition",
        "title": "What is Advance Payment?",
        "paragraphs": [
          "Also called cash in advance or prepayment, it is the safest term for the seller and the riskiest for the buyer. It is often used for new customers, made-to-order goods, small orders and high-risk markets. A common version is a deposit before production and the balance before shipment."
        ]
      },
      {
        "id": "how-it-works",
        "title": "How Advance Payment works",
        "subsections": [
          {
            "title": "Step by step",
            "steps": [
              "The buyer and seller agree on the price and terms. The seller issues a proforma invoice.",
              "The buyer verifies the seller, including company details, track record and bank account.",
              "The buyer pays the deposit, often by telegraphic transfer.",
              "The seller produces or prepares the goods.",
              "The buyer arranges inspection or reviews production updates.",
              "The buyer pays the balance, before shipment or against copy documents.",
              "The seller ships the goods and sends the documents."
            ]
          },
          {
            "title": "Common structures",
            "bullets": [
              "100% advance: full payment before shipment.",
              "30/70: 30% deposit and 70% balance before shipment.",
              "Balance against copy B/L: the balance is paid when the seller sends a copy of the bill of lading."
            ]
          },
          {
            "title": "Risks for buyers",
            "bullets": [
              "The seller may fail to deliver, deliver late or ship poor quality goods.",
              "Fraudulent suppliers or fake websites.",
              "Changed bank details sent by email in payment fraud schemes.",
              "Difficulty recovering money across borders."
            ]
          },
          {
            "title": "How buyers reduce risk",
            "steps": [
              "Check the supplier's registration, address and references.",
              "Visit or audit the factory, or hire a third party.",
              "Use pre-shipment inspection before paying the balance.",
              "Ask for an advance payment guarantee from the supplier's bank for large deposits.",
              "Use escrow or a letter of credit instead for high-value or new relationships.",
              "Verify bank details by phone and pay only to an account in the company's name."
            ]
          }
        ]
      },
      {
        "id": "why-it-matters",
        "title": "Why Advance Payment matters",
        "paragraphs": [
          "For sellers, advance payment removes credit risk and helps fund production. For buyers, it ties up cash and exposes them to non-performance. Whether it is acceptable depends on trust, the amount and the available protections."
        ]
      },
      {
        "id": "example",
        "title": "Advance Payment example",
        "paragraphs": [
          "A Singapore importer orders custom goods from a new factory. The factory requires 30% deposit and 70% before shipment. The importer verifies the factory, pays the deposit, and hires an inspector. After a satisfactory inspection report, it pays the balance and the factory ships."
        ]
      },
      {
        "id": "key-points",
        "title": "Key points to remember",
        "bullets": [
          "Buyer pays first; seller carries minimal payment risk.",
          "Verify the supplier and the bank account.",
          "Tie the balance payment to inspection or documents.",
          "Consider guarantees, escrow or L/C for large amounts.",
          "Keep records of all agreements and payments.",
          "Beware of payment fraud and changed bank details."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What is advance payment in trade?",
        "answer": "Payment made before goods are shipped."
      },
      {
        "question": "Is advance payment safe for buyers?",
        "answer": "Only with a verified supplier and added protections."
      },
      {
        "question": "What is a typical advance payment?",
        "answer": "Often 30% deposit and 70% balance, but it varies."
      },
      {
        "question": "Can I get my advance payment back?",
        "answer": "Possibly, with a guarantee or through legal or bank channels, but recovery can be hard."
      },
      {
        "question": "What is a safer alternative?",
        "answer": "Escrow or a letter of credit."
      }
    ],
    "related": [
      "Cash in Advance (CIA)",
      "Telegraphic Transfer (T/T)",
      "Escrow",
      "Pre-Shipment Inspection (PSI)",
      "Bank Guarantee",
      "Proforma Invoice"
    ]
  },
}
