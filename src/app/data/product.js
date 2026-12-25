import { productPrices } from "./price";

export const USD_RATE = 16000;

export const getLowestPrice = (slug) => {
    const productPriceData = productPrices[slug];
    if (!productPriceData) return 0;

    const firstPackageType = Object.values(productPriceData)[0];
    const allPrices = Object.values(firstPackageType);
    return Math.min(...allPrices);
};

export const getLowestPriceUsd = (slug) => {
    const lowest = getLowestPrice(slug);
    return lowest ? Math.round(lowest / USD_RATE) : 0;
};

const formatStartPrice = (slug) =>
    `From IDR ${getLowestPrice(slug).toLocaleString("id-ID")} (~$${getLowestPriceUsd(slug)} USD)`;

export const products = [
    {
        id: 1,
        slug: "west-nusa-penida-tour",
        isBestSeller: true,
        badge: "Best Seller",

        productData: {
        title: "West Nusa Penida Tour",
        place: "Nusa Penida, Bali",
        desc1:
            "Experience the beauty of West Nusa Penida on a private and comfortable full-day tour. This trip takes you to the island’s most iconic landmarks, including Kelingking Beach, Broken Beach, Angel’s Billabong, and Crystal Bay. Each location offers breathtaking cliff views, turquoise waters, and perfect photo opportunities for couples, families, and adventure travelers.",
        desc2:
            "During the tour, you will travel in a private air-conditioned car with a friendly English-speaking local driver who will guide you to each destination. Fast boat tickets from Sanur to Nusa Penida are included, ensuring a smooth and hassle-free journey. Whether you're looking for relaxation or adventure, this tour provides the perfect blend of comfort, flexibility, and unforgettable scenery.",
        desc3:
            "This tour is ideal for travelers who want a safe, customizable, and private experience on one of Bali’s most beautiful islands. With transparent pricing and no hidden fees, you can enjoy the day stress-free while exploring the best highlights of West Nusa Penida.",
        },

        images: [
            { src: "/images/tours/west-nusa-penida-tour/1.jpg", alt: "Kelingking Beach" },
            { src: "/images/tours/west-nusa-penida-tour/2.jpg", alt: "Broken Beach" },
            { src: "/images/tours/west-nusa-penida-tour/3.jpg", alt: "Angel's Billabong" },
            { src: "/images/tours/west-nusa-penida-tour/4.jpg", alt: "Crystal Bay" },
        ],

        tourDetailAbout: [
            { icon: "clock", name: "Duration", title: "10–12 Hours" },
            { icon: "activity", name: "Type", title: "Private Tour" },
            { icon: "users", name: "Group Size", title: "Private (1–15 Pax)" },
            { icon: "globe", name: "Languages", title: "English" },
            { icon: "dollar", name: "Start Price", title: formatStartPrice("west-nusa-penida-tour") },
        ],

        highlightsData: [
            {
                icon: "car",
                title: "100% Private Car & Driver",
                desc: "Your own AC car & local driver-guide (doubles as your photographer).",
            },
            {
                icon: "fastBoat",
                title: "Fast Boat & Lunch Included",
                desc: "Round-trip Sanur fast boat tickets, island lunch & all entry fees.",
            },
            {
                icon: "island",
                title: "4 Iconic West Coast Spots",
                desc: "Visit Kelingking T-Rex Cliff, Broken Beach, Angel’s Billabong & Crystal Bay.",
            },
        ],

        itineraryData: [
            {
                time: "06:30 AM",
                title: "Bali Hotel Pick-Up (Optional)",
                desc: "Private AC pick-up from your Bali hotel if you select 'With Hotel Transfer'. Guests selecting 'Without Hotel Transfer' meet directly at our Sanur Harbour office by 07:45 AM."
            },
            {
                time: "07:45 AM",
                title: "Fast Boat Check-In at Sanur Harbour",
                desc: "Assisted check-in at our Sanur Harbour office (Jl. Pantai Matahari Terbit) and boarding preparation."
            },
            {
                time: "08:30 AM",
                title: "Fast Boat to Nusa Penida",
                desc: "Scenic 45-minute fast boat crossing from Sanur Harbour to Nusa Penida."
            },
            {
                time: "09:15 AM",
                title: "Arrival & Meet Your Private Driver",
                desc: "Personal welcome with name sign at Nusa Penida Harbour and depart in your private AC car."
            },
            {
                time: "10:15 AM",
                title: "Kelingking Beach (T-Rex Cliff)",
                desc: "Take in the world-famous T-Rex cliff panorama while your driver helps capture the best photos."
            },
            {
                time: "11:45 AM",
                title: "Broken Beach (Pasih Uug)",
                desc: "Walk around the dramatic natural coastal rock arch overlooking turquoise waters."
            },
            {
                time: "12:30 PM",
                title: "Angel’s Billabong",
                desc: "Explore the crystal-clear natural rock infinity pool right beside the Indian Ocean."
            },
            {
                time: "01:15 PM",
                title: "Lunch at Local Restaurant (Included)",
                desc: "Relax and enjoy an Indonesian lunch at a comfortable local island restaurant."
            },
            {
                time: "02:30 PM",
                title: "Crystal Bay Beach",
                desc: "Unwind, swim, or sunbathe on the calm palm-fringed white sand beach."
            },
            {
                time: "04:00 PM",
                title: "Return to Nusa Penida Harbour",
                desc: "Private transfer back to the harbor and afternoon fast boat check-in."
            },
            {
                time: "04:30 PM",
                title: "Fast Boat Back to Sanur",
                desc: "Return fast boat crossing to Sanur Harbour, Bali."
            },
            {
                time: "05:30 PM",
                title: "Arrival in Sanur & Hotel Drop-Off",
                desc: "Arrive at Sanur Harbour (or private drop-off back to your Bali hotel if 'With Hotel Transfer' is selected)."
            },
        ],

        inclusionsData: {
            included: [
                "Private Air-Conditioned Car & Fuel on Nusa Penida (Never Shared)",
                "English-Speaking Local Driver-Guide (Assists with Photos)",
                "Round-Trip Fast Boat Tickets (Sanur ↔ Nusa Penida)",
                "Indonesian Lunch at Local Island Restaurant",
                "All Attraction Entrance Tickets & Parking Fees",
                "Nusa Penida Government Island Retribution Fee (IDR 25,000 / person)",
                "Full Travel Insurance Coverage Throughout the Trip",
                "Bali Hotel Pick-Up & Drop-Off (When 'With Hotel Transfer' Option Selected)",
            ],
            excluded: [
                "Personal Expenses & Extra Beverages",
            ],
        },

        faqData: [
            {
                id: 1,
                title: "Is this a 100% private tour?",
                desc: "Yes! Your car and driver-guide on Nusa Penida are 100% private for your group only—you will never be combined with strangers in the vehicle. (The fast boat crossing between Sanur and Nusa Penida is a standard public fast boat)."
            },
            {
                id: 2,
                title: "What is the difference between 'Without Hotel Transfer' and 'With Hotel Transfer'?",
                desc: "'Without Hotel Transfer' is our best-value option if you prefer to take your own Grab/Gojek or stay near Sanur—simply meet our team at our Sanur Harbour office by 07:45 AM. 'With Hotel Transfer' includes private round-trip AC pick-up and drop-off directly from your Bali hotel (covering Sanur, Kuta, Legian, Seminyak, Canggu, Jimbaran, Nusa Dua, Denpasar, and Central Ubud)."
            },
            {
                id: 3,
                title: "Is lunch included in the tour price?",
                desc: "Yes, an Indonesian lunch at a local island restaurant is included in your package (vegetarian and halal-friendly options available)."
            },
            {
                id: 4,
                title: "How does 'Pay on the Spot' work?",
                desc: "Select your date and click 'Pay on the Spot' to confirm your reservation instantly via WhatsApp with no upfront credit card charge. You can pay upon morning hotel pick-up or at our Sanur Harbour check-in office."
            },
            {
                id: 5,
                title: "Are fast boat tickets, island retribution tax, and insurance included?",
                desc: "Yes! Round-trip fast boat tickets from Sanur, all attraction entrance & parking fees, the Nusa Penida Government Island Retribution Fee (IDR 25,000 / person), and full travel insurance coverage throughout your journey are all included—no surprise harbor charges."
            },
            {
                id: 6,
                title: "Is this tour suitable for couples and families?",
                desc: "Yes, because it is a private tour, your driver adjusts the pace to suit couples, families with children, or groups of friends."
            },
        ],
    },
    {
        id: 2,
        slug: "east-nusa-penida-tour",

        productData: {
        title: "East Nusa Penida Tour",
        place: "Nusa Penida, Bali",
        desc1:
            "The East of Nusa Penida Day Tour is a perfect choice for travelers who want to explore the most scenic and unspoiled eastern side of Nusa Penida Island. This full-day tour starts with a convenient hotel pick-up in Bali, followed by a fast boat ride from Sanur to Nusa Penida. Accompanied by a local guide, you will discover dramatic coastal cliffs, turquoise waters, and breathtaking viewpoints that make East Nusa Penida one of Bali’s most photogenic destinations.",
        desc2:
            "During this East Nusa Penida tour, you will visit iconic spots such as Atuh Beach and Diamond Beach, famous for their white sand, crystal-clear ocean, and stunning cliffside panoramas. These locations are ideal for sightseeing, short beach walks, and capturing memorable photos. A lunch break at a local restaurant is available (optional), allowing you to relax and enjoy the island atmosphere before continuing your journey.",
        desc3:
            "The highlight of the East of Nusa Penida Day Tour is a visit to the famous Tree House (Rumah Pohon Molenteng), offering panoramic views over the ocean and rugged cliffs—one of the most Instagrammable spots on the island. After a full day exploring the best of East Nusa Penida, you will return to Bali by fast boat and be transferred back to your hotel, completing an unforgettable Nusa Penida day trip experience.",
        },

        images: [
            { src: "/images/tours/east-nusa-penida-tour/1.jpg", alt: "Tree House" },
            { src: "/images/tours/east-nusa-penida-tour/2.jpg", alt: "Diamond Beach" },
            { src: "/images/tours/east-nusa-penida-tour/3.jpg", alt: "Atuh Beach" },
            { src: "/images/tours/east-nusa-penida-tour/4.jpg", alt: "Sanur Harbour" },
        ],

        tourDetailAbout: [
            { icon: "clock", name: "Duration", title: "10–12 Hours" },
            { icon: "activity", name: "Type", title: "Private Tour" },
            { icon: "users", name: "Group Size", title: "Private (1–15 Pax)" },
            { icon: "globe", name: "Languages", title: "English" },
            { icon: "dollar", name: "Start Price", title: formatStartPrice("east-nusa-penida-tour") },
        ],

        highlightsData: [
            {
                icon: "mapPin",
                title: "Iconic East Nusa Penida",
                desc: "Atuh Beach, Diamond Beach & Tree House views.",
            },
            {
                icon: "walking",
                title: "Comfortable Day Trip",
                desc: "Hotel pick-up, fast boat & local guide.",
            },
            {
                icon: "camera",
                title: "Photo-Worthy Landscapes",
                desc: "Cliffs, beaches & ocean panoramas.",
            },
        ],

        itineraryData: [
            {
                time: "06:30 AM",
                title: "Hotel Pick-up",
                desc: "Pick-up from your hotel in Bali and transfer to Sanur Harbour."
            },
            {
                time: "07:30 AM",
                title: "Fast Boat Check-in",
                desc: "Check-in and board the fast boat at Sanur Harbour."
            },
            {
                time: "08:00 AM",
                title: "Depart to Nusa Penida",
                desc: "Fast boat departure from Sanur to Nusa Penida. The journey takes approximately 45 minutes."
            },
            {
                time: "08:45 AM",
                title: "Arrive at Nusa Penida",
                desc: "Arrive at Nusa Penida Harbour and meet your local driver/guide."
            },
            {
                time: "09:30 AM",
                title: "Atuh Beach",
                desc: "Visit the beautiful Atuh Beach, surrounded by dramatic cliffs and turquoise waters. Enjoy the stunning coastal scenery and take memorable photos."
            },
            {
                time: "10:45 AM",
                title: "Diamond Beach",
                desc: "Explore the iconic Diamond Beach, famous for its white sand, crystal-clear turquoise water, and dramatic limestone cliffs."
            },
            {
                time: "12:30 PM",
                title: "Lunch Break",
                desc: "Enjoy an Indonesian lunch at a local restaurant."
            },
            {
                time: "01:30 PM",
                title: "Tree House (Rumah Pohon Molenteng)",
                desc: "Visit the famous Tree House and enjoy panoramic views of the coastline and surrounding cliffs."
            },
            {
                time: "02:30 PM",
                title: "Raja Lima Beach View",
                desc: "Visit the Raja Lima viewpoint and admire spectacular panoramic views of the coastline, cliffs, and surrounding islands."
            },
            {
                time: "03:30 PM",
                title: "Return to Nusa Penida Harbour",
                desc: "Depart for Nusa Penida Harbour and prepare for the return journey to Bali."
            },
            {
                time: "04:00 PM",
                title: "Fast Boat Check-in",
                desc: "Check-in and board the fast boat back to Bali."
            },
            {
                time: "04:30 PM",
                title: "Depart to Bali",
                desc: "Fast boat departure from Nusa Penida to Sanur Harbour."
            },
            {
                time: "05:15 PM",
                title: "Arrive in Sanur",
                desc: "Arrive at Sanur Harbour and transfer back to your hotel."
            },
            {
                time: "06:00 PM",
                title: "Hotel Drop-off",
                desc: "Arrive at your hotel and end of the tour."
            }
        ],

        inclusionsData: {
            included: [
                "Private Air-Conditioned Car & Driver",
                "English-Speaking Local Guide",
                "Hotel pick-up & drop-off in Bali (Optional)",
                "Return fast boat ticket",
                "Lunch at Local Restaurant",
                "All entrance tickets & Parking Fees",
                "Tree House Ticket Photo",
                "Nusa Penida Government Island Retribution Fee (IDR 25,000 / person)",
                "Full Travel Insurance Coverage Throughout the Trip",
            ],
            excluded: [
                "Personal Expenses",
            ],
        },

        faqData: [
            {
                id: 1,
                title: "Is this a full-day tour?",
                desc: "Yes, this is a full-day tour starting early morning and returning to your hotel in the late afternoon."
            },
            {
                id: 2,
                title: "Is lunch included in the tour?",
                desc: "Yes, an Indonesian lunch at a local restaurant is included."
            },
            {
                id: 3,
                title: "Is this tour suitable for children or elderly?",
                desc: "Yes, but some locations involve stairs and uneven paths, so basic mobility is recommended."
            },
            {
                id: 4,
                title: "What should I bring for the tour?",
                desc: "Comfortable shoes, sunscreen, hat, camera, and personal essentials are recommended."
            },
            {
                id: 5,
                title: "Can I customize the itinerary?",
                desc: "Minor adjustments may be possible depending on conditions and should be discussed in advance."
            },
            {
                id:6,
                title:'Is hotel pickup and drop-off available in all areas of Bali?',
                desc:'Hotel pickup and drop-off service is available from selected areas, including Ubud, Denpasar, Canggu, Seminyak, Legian, Kuta, Tuban, Jimbaran, Sanur, Tanjung Benoa, and Nusa Dua. For locations outside these pickup zones, additional charges may apply—please contact us for more details or custom pickup arrangements.'
            },
        ],
    },
    {
        id: 3,
        slug: "west-nusa-penida-snorkeling-tour",
        isBestSeller: true,
        badge: "Best Seller",

        productData: {
        title: "West Nusa Penida + Snorkeling Tour",
        place: "Nusa Penida, Bali",
        desc1:
            "The West Nusa Penida Snorkeling Tour is a complete full-day experience designed for travelers who want to explore the most iconic attractions in West Nusa Penida while enjoying an exciting snorkeling adventure. This popular West Nusa Penida Tour begins with convenient hotel pick-up in Bali, followed by a fast boat transfer from Sanur to Nusa Penida Island. With a private air-conditioned vehicle and a friendly local driver, you will comfortably explore dramatic coastal cliffs, crystal-clear waters, and some of the most photographed viewpoints in Bali.",
        desc2:
            "During the West Nusa Penida Snorkeling Tour, you will visit top highlights including Kelingking Beach, Broken Beach, and Angel’s Billabong. These famous landmarks are known for their breathtaking ocean panoramas and unique rock formations, making them must-visit destinations on any West Nusa Penida Tour itinerary. A lunch stop at a local restaurant is available (personal expense), giving you time to relax before continuing your island adventure.",
        desc3:
            "The highlight of the West Nusa Penida Snorkeling Tour is an unforgettable Nusa Penida snorkeling experience at Crystal Bay, one of the island’s best snorkeling spots. Swim in clear blue waters, explore vibrant coral reefs, and discover tropical marine life in a safe and guided environment. After a full day of sightseeing and snorkeling in West Nusa Penida, you will return to Bali by fast boat and be transferred back to your hotel, completing a memorable West Nusa Penida Snorkeling Tour experience.",
        },

        images: [
            { src: "/images/tours/west-nusa-penida-snorkeling-tour/1.jpg", alt: "Crystal Bay Snorkeling" },
            { src: "/images/tours/west-nusa-penida-snorkeling-tour/2.jpg", alt: "Kelingking Beach" },
            { src: "/images/tours/west-nusa-penida-snorkeling-tour/3.jpg", alt: "Broken Beach" },
            { src: "/images/tours/west-nusa-penida-snorkeling-tour/4.jpg", alt: "Angel's Billabong" },
        ],

        tourDetailAbout: [
            { icon: "clock", name: "Duration", title: "10–12 Hours" },
            { icon: "activity", name: "Type", title: "Private Tour" },
            { icon: "users", name: "Group Size", title: "Private (1–15 Pax)" },
            { icon: "globe", name: "Languages", title: "English" },
            { icon: "dollar", name: "Start Price", title: formatStartPrice("west-nusa-penida-snorkeling-tour") },
        ],

        highlightsData: [
            {
                icon: "snorkel",
                title: "Crystal Bay Snorkeling",
                desc: "Swim in clear waters and explore vibrant coral reefs."
            },
            {
                icon: "mapPin",
                title: "Iconic West Nusa Penida",
                desc: "Visit Kelingking Beach, Broken Beach & Angel’s Billabong."
            },
            {
                icon: "camera",
                title: "Spectacular Cliff Views",
                desc: "Enjoy dramatic ocean panoramas and photo-worthy landscapes."
            },
        ],

        itineraryData: [
            {
                time: "08:00 AM",
                title: "Fast Boat Check-In",
                desc: "Check-in at Sanur Harbour and prepare for departure to Nusa Penida."
            },
            {
                time: "08:30 AM",
                title: "Fast Boat Departure",
                desc: "Depart from Sanur to Nusa Penida by fast boat."
            },
            {
                time: "09:30 AM",
                title: "Arrival at Nusa Penida",
                desc: "Arrive at Nusa Penida Harbour and meet your local driver."
            },
            {
                time: "10:00 AM",
                title: "Visit Kelingking Beach",
                desc: "Enjoy the iconic T-Rex cliff view and take stunning photos."
            },
            {
                time: "11:30 AM",
                title: "Broken Beach",
                desc: "Explore the natural rock arch and beautiful coastal scenery."
            },
            {
                time: "12:15 PM",
                title: "Angel’s Billabong",
                desc: "Visit the natural infinity pool with breathtaking ocean views."
            },
            {
                time: "01:30 PM",
                title: "Lunch Break (Included)",
                desc: "Enjoy an Indonesian lunch at a local island restaurant."
            },
            {
                time: "02:30 PM",
                title: "Transfer to Snorkeling Point",
                desc: "Head to the harbor and prepare for snorkeling activity."
            },
            {
                time: "03:00 PM",
                title: "4 Spots Snorkeling at Manta Bay",
                desc: "Enjoy snorkeling in crystal-clear waters and discover vibrant coral reefs and tropical fish."
            },
            {
                time: "04:30 PM",
                title: "Return to Harbour",
                desc: "Finish snorkeling and return to Nusa Penida Harbour."
            },
            {
                time: "05:00 PM",
                title: "Fast Boat to Sanur",
                desc: "Return to Bali by fast boat."
            },
            {
                time: "06:00 PM",
                title: "Arrival & Hotel Drop-Off",
                desc: "Arrive at Sanur Harbour and transfer back to your hotel."
            },
        ],

        inclusionsData: {
            included: [
                "Private Air-Conditioned Car & Driver",
                "English-Speaking Local Guide",
                "Hotel pick-up & drop-off in Bali (Optional)",
                "Return fast boat ticket",
                "Lunch at Local Restaurant",
                "All entrance tickets & Parking Fees",
                "Nusa Penida Government Island Retribution Fee (IDR 25,000 / person)",
                "Full Travel Insurance Coverage Throughout the Trip",
                "Photo and Video Documentation by Gopro",
                "Snorkeling Equipment & Towels",
            ],
            excluded: [
                "Personal Expenses",
            ],
        },

        faqData: [
            {
                id: 1,
                title: "Is this a full-day tour?",
                desc: "Yes, this is a full-day tour starting in the morning and returning to Bali in the late afternoon or evening."
            },
            {
                id: 2,
                title: "Which snorkeling spots will we visit?",
                desc: "You will snorkel at popular spots such as Crystal Bay and other selected snorkeling points depending on sea conditions."
            },
            {
                id: 3,
                title: "Is snorkeling equipment included?",
                desc: "Yes, snorkeling equipment including mask, snorkel, and life jacket is included in the package."
            },
            {
                id: 4,
                title: "Is lunch included in the package?",
                desc: "Yes, an Indonesian lunch at a local restaurant on Nusa Penida is included in the package."
            },
            {
                id: 5,
                title: "Is this tour suitable for beginners?",
                desc: "Yes, this tour is suitable for beginners. Life jackets are provided and our guide will assist you during the snorkeling activity."
            },
            {
                id: 6,
                title: "What should I bring for the tour?",
                desc: "We recommend bringing sunscreen, swimwear, a towel, a change of clothes, sunglasses, and personal cash for additional expenses."
            },
        ],
    },
    {
        id: 4,
        slug: "west-east-tour-combination",

        productData: {
        title: "West + East Tour Combination",
        place: "Nusa Penida, Bali",
        desc1:
            "Explore the very best of Nusa Penida in one unforgettable day with our West + East Tour Combination. This full-day adventure takes you to the island’s most iconic landmarks, combining dramatic coastal cliffs, crystal-clear waters, and breathtaking panoramic viewpoints. Perfect for travelers who want to maximize their time, this tour showcases both sides of the island in a seamless and well-organized journey.",
        desc2:
            "Begin your adventure in the west with a visit to the world-famous Kelingking Beach, known for its T-Rex shaped cliff and spectacular ocean views. Continue to the natural arch of Broken Beach and the stunning infinity pool formation at Angel's Billabong. On the eastern side, discover the white sands and turquoise waters of Diamond Beach and Atuh Beach, followed by panoramic views from the famous Rumah Pohon Molenteng.",
        desc3:
            "End the day relaxing at Crystal Bay, a serene beach perfect for enjoying the sunset and soaking in the island atmosphere. This tour focuses on sightseeing and photography, offering the perfect balance of adventure and relaxation without snorkeling activities. The West + East Tour Combination is ideal for those seeking the ultimate Nusa Penida experience in just one day.",
        },

        images: [
            { src: "/images/tours/west-east-tour-combination/1-new.jpg", alt: "Broken Beach" },
            { src: "/images/tours/west-east-tour-combination/2-new.jpg", alt: "Kelingking Beach" },
            { src: "/images/tours/west-east-tour-combination/3.jpg", alt: "Angel's Billabong" },
            { src: "/images/tours/west-east-tour-combination/4.jpg", alt: "Rumah Pohon Molenteng" },
            { src: "/images/tours/west-east-tour-combination/5.jpg", alt: "Atuh Beach" },
            { src: "/images/tours/west-east-tour-combination/6.jpg", alt: "Diamond Beach" },
            { src: "/images/tours/west-east-tour-combination/7.jpg", alt: "Crystal Bay" },
        ],

        tourDetailAbout: [
            { icon: "clock", name: "Duration", title: "11–12 Hours" },
            { icon: "activity", name: "Type", title: "Private Tour" },
            { icon: "users", name: "Group Size", title: "Private (1–15 Pax)" },
            { icon: "globe", name: "Languages", title: "English" },
            { icon: "dollar", name: "Start Price", title: formatStartPrice("west-east-tour-combination") },
        ],

        highlightsData: [
            {
                icon: "map",
                title: "West & East in One Day",
                desc: "Explore the island’s top highlights from both sides in a single trip."
            },
            {
                icon: "camera",
                title: "Iconic Photo Spots",
                desc: "Visit Kelingking Beach, Diamond Beach, and Rumah Pohon Molenteng."
            },
            {
                icon: "cliff",
                title: "Cliffs, Beaches & Crystal Bay",
                desc: "Discover dramatic cliffs, natural rock formations, and relax by the sea."
            },
        ],

        itineraryData: [
            {
                time: "06:30 AM",
                title: "Hotel Pick-up",
                desc: "Pick-up from your hotel in Bali and transfer to Sanur Harbour."
            },
            {
                time: "07:30 AM",
                title: "Fast Boat Check-in",
                desc: "Check-in and board the fast boat at Sanur Harbour."
            },
            {
                time: "08:00 AM",
                title: "Depart to Nusa Penida",
                desc: "Fast boat departure from Sanur to Nusa Penida. The journey takes approximately 45 minutes."
            },
            {
                time: "08:45 AM",
                title: "Arrive at Nusa Penida",
                desc: "Arrive at Nusa Penida Harbour and meet your local driver/guide."
            },
            {
                time: "09:30 AM",
                title: "Diamond Beach",
                desc: "Visit the iconic Diamond Beach, famous for its crystal-clear turquoise water, white sand, and dramatic limestone cliffs. Enjoy the breathtaking coastal scenery and capture memorable photos."
            },
            {
                time: "11:00 AM",
                title: "Tree House (Rumah Pohon Molenteng)",
                desc: "Visit the famous Tree House and enjoy panoramic views of Nusa Penida's stunning coastline and surrounding cliffs."
            },
            {
                time: "12:30 PM",
                title: "Lunch Break",
                desc: "Enjoy an Indonesian lunch at a local restaurant."
            },
            {
                time: "01:30 PM",
                title: "Kelingking Beach",
                desc: "Visit the iconic Kelingking Beach viewpoint and admire the famous T-Rex-shaped cliff overlooking the turquoise ocean."
            },
            {
                time: "02:45 PM",
                title: "Paluang Cliff",
                desc: "Continue to Paluang Cliff, one of Nusa Penida's spectacular viewpoints. Enjoy panoramic ocean views and take memorable photos from the unique cliffside viewpoint."
            },
            {
                time: "03:30 PM",
                title: "Return to Nusa Penida Harbour",
                desc: "Depart for Nusa Penida Harbour and prepare for the return journey to Bali."
            },
            {
                time: "04:00 PM",
                title: "Fast Boat Check-in",
                desc: "Check-in and board the fast boat back to Bali."
            },
            {
                time: "04:30 PM",
                title: "Depart to Bali",
                desc: "Fast boat departure from Nusa Penida to Sanur Harbour."
            },
            {
                time: "05:15 PM",
                title: "Arrive in Sanur",
                desc: "Arrive at Sanur Harbour and transfer back to your hotel."
            },
            {
                time: "06:00 PM",
                title: "Hotel Drop-off",
                desc: "Arrive at your hotel and end of the tour."
            }
        ],

        inclusionsData: {
            included: [
                "Private Air-Conditioned Car & Driver",
                "English-Speaking Local Guide",
                "Hotel pick-up & drop-off in Bali (Optional)",
                "Return fast boat ticket",
                "Lunch at Local Restaurant",
                "All entrance tickets & Parking Fees",
                "Tree House Ticket Photo",
                "Nusa Penida Government Island Retribution Fee (IDR 25,000 / person)",
                "Full Travel Insurance Coverage Throughout the Trip",
            ],
            excluded: [
                "Personal Expenses",
            ],
        },

        faqData: [
            {
                id: 1,
                title: "Is this a full-day tour?",
                desc: "Yes, this is a full-day tour lasting approximately 12 hours from morning until evening."
            },
            {
                id: 2,
                title: "Does this tour include both West and East Nusa Penida?",
                desc: "Yes, the tour covers the top highlights on both the west and east sides of Nusa Penida."
            },
            {
                id: 3,
                title: "Is snorkeling included in this package?",
                desc: "Snorkeling is not included in the standard package, but it can be arranged upon request and discussed further before booking."
            },
            {
                id: 4,
                title: "Is lunch included?",
                desc: "Yes, an Indonesian lunch at a local island restaurant is included in the package."
            },
            {
                id: 5,
                title: "Is this tour suitable for children or older travelers?",
                desc: "Yes, but please note that some locations require walking and stairs, especially at Diamond Beach and Rumah Pohon."
            },
            {
                id: 6,
                title: "What should I bring?",
                desc: "We recommend comfortable shoes, sunscreen, sunglasses, a hat, and personal cash for meals or entrance fees."
            },
        ],
    },
    {
        id: 5,
        slug: "snorkeling-at-manta-point",

        productData: {
        title: "Snorkeling at Manta Point",
        place: "Nusa Penida, Bali",
        desc1:
            "Experience an unforgettable marine adventure with our Snorkeling at Manta Point tour in Nusa Penida. This exciting trip takes you to one of Bali’s most famous snorkeling spots, where you’ll have the chance to swim alongside majestic manta rays in their natural habitat. With crystal-clear waters and vibrant marine life, Manta Point offers a truly breathtaking underwater experience.",
        desc2:
            "The journey begins with a boat ride along the stunning coastline of Nusa Penida, leading you to the iconic Manta Point. Here, you can snorkel in open waters guided by experienced local professionals who prioritize safety and comfort. Besides manta rays, you may also encounter colorful coral reefs and tropical fish, making the experience even more memorable.",
        desc3:
            "Perfect for ocean lovers and adventure seekers, this tour is suitable for beginners and experienced snorkelers alike. Snorkeling at Manta Point in Nusa Penida promises a once-in-a-lifetime opportunity to connect with nature and explore the beauty beneath the surface.",
        },

        images: [
            { src: "/images/tours/snorkeling-at-manta-point/1.jpg", alt: "Manta Point Snorkeling" },
            { src: "/images/tours/snorkeling-at-manta-point/2.jpg", alt: "Manta Point View" },
            { src: "/images/tours/snorkeling-at-manta-point/3.jpg", alt: "Manta Point Underwater" },
            { src: "/images/tours/snorkeling-at-manta-point/4.jpg", alt: "Manta Point" },
        ],

        tourDetailAbout: [
            { icon: "clock", name: "Duration", title: "6–8 Hours" },
            { icon: "activity", name: "Type", title: "Private Tour" },
            { icon: "users", name: "Group Size", title: "Private (1–15 Pax)" },
            { icon: "globe", name: "Languages", title: "English" },
            { icon: "dollar", name: "Start Price", title: formatStartPrice("snorkeling-at-manta-point") },
        ],

        highlightsData: [
            {
                icon: "anchor",
                title: "Swim with Manta Rays",
                desc: "Snorkel alongside majestic manta rays in their natural habitat."
            },
            {
                icon: "waves",
                title: "Clear Blue Waters",
                desc: "Explore the beautiful waters of Nusa Penida."
            },
            {
                icon: "shield",
                title: "Safe & Guided Tour",
                desc: "Enjoy a safe trip with experienced local guides."
            },
        ],

        itineraryData: [
            {
                time: "08:00 AM",
                title: "Hotel Pick-Up",
                desc: "Pick-up from your hotel in Nusa Penida and transfer to the harbor."
            },
            {
                time: "08:30 AM",
                title: "Arrival & Safety Briefing",
                desc: "Meet the snorkeling team and receive a short safety briefing."
            },
            {
                time: "09:00 AM",
                title: "Boat Departure to Manta Point",
                desc: "Depart by boat to the famous Manta Point snorkeling area."
            },
            {
                time: "09:45 AM",
                title: "Snorkeling at Manta Point",
                desc: "Swim and snorkel with majestic manta rays in their natural habitat."
            },
            {
                time: "11:30 AM",
                title: "Additional Snorkeling Spots",
                desc: "Explore nearby coral reefs and tropical fish at selected spots."
            },
            {
                time: "01:30 PM",
                title: "Return to Harbor",
                desc: "Boat ride back to the harbor."
            },
            {
                time: "02:00 PM",
                title: "Drop-Off & Tour Ends",
                desc: "Transfer back to your hotel and end of the tour."
            },
        ],

        inclusionsData: {
            included: [
                "Private Air-Conditioned Car & Driver",
                "English-Speaking Local Guide",
                "Hotel pick-up & drop-off in Bali (Optional)",
                "Return fast boat ticket",
                "Lunch at Local Restaurant",
                "All entrance tickets & Parking Fees",
                "Nusa Penida Government Island Retribution Fee (IDR 25,000 / person)",
                "Full Travel Insurance Coverage Throughout the Trip",
                "Photo and Video Documentation by Gopro",
                "Snorkeling Equipment & Towels",
            ],
            excluded: [
                "Personal Expenses",
            ],
        },

        faqData: [
            {
                id: 1,
                title: "Is this tour suitable for beginners?",
                desc: "Yes, this tour is suitable for beginners. Life jackets are provided and guides will assist you during snorkeling."
            },
            {
                id: 2,
                title: "Are manta ray sightings guaranteed?",
                desc: "Manta rays are often seen at Manta Point, but sightings depend on ocean and weather conditions."
            },
            {
                id: 3,
                title: "Is snorkeling equipment included?",
                desc: "Yes, mask, snorkel, and life jacket are included in the package."
            },
            {
                id: 4,
                title: "How long is the tour?",
                desc: "The tour lasts approximately 6 hours, starting at 08:00 AM."
            },
            {
                id: 5,
                title: "What should I bring?",
                desc: "Bring swimwear, towel, sunscreen, and personal cash for additional expenses."
            },
            {
                id: 6,
                title: "Is hotel pick-up included?",
                desc: "Yes, hotel pick-up and drop-off in Nusa Penida are included."
            },
        ],
    },
    {
        id: 6,
        slug: "private-nusa-lembongan-tour",

        productData: {
        title: "Private Nusa Lembongan Tour",
        place: "Nusa Lembongan, Bali",
        desc1:
            "Private Nusa Lembongan Tour is the perfect choice for travelers seeking an exclusive and flexible island experience from Bali. This full-day private tour includes hotel pick-up, fast boat transfers, and a personalized itinerary designed to let you explore Nusa Lembongan comfortably and at your own pace. Enjoy the beauty of white sand beaches, clear turquoise waters, and breathtaking coastal cliffs without sharing the experience with other groups.",
        desc2:
            "During your Private Nusa Lembongan Tour, you will visit top attractions such as Devil’s Tear, Dream Beach, and the iconic Yellow Bridge. With a private driver and guide, you can take your time capturing photos, enjoying scenic views, and discovering the peaceful charm of the island. This tour is ideal for couples, families, or small groups who value privacy and convenience.",
        desc3:
            "For a more adventurous experience, you can add snorkeling to your Private Nusa Lembongan Tour at popular spots like Manta Bay and Crystal Bay. Swim in crystal-clear waters and explore vibrant marine life before continuing your island exploration. Combining relaxation, adventure, and comfort, this tour offers one of the best ways to discover Nusa Lembongan in a private setting.",
        },

        images: [
            { src: "/images/tours/private-nusa-lembongan-tour/1.jpg", alt: "Yellow Bridge" },
            { src: "/images/tours/private-nusa-lembongan-tour/2.jpg", alt: "Devil's Tear" },
            { src: "/images/tours/private-nusa-lembongan-tour/3.jpg", alt: "Dream Beach" },
            { src: "/images/tours/west-nusa-penida-snorkeling-tour/1.jpg", alt: "Crystal Bay" },
            { src: "/images/tours/snorkeling-at-manta-point/1.jpg", alt: "Manta Bay" },
        ],

        tourDetailAbout: [
            { icon: "clock", name: "Duration", title: "8–9 Hours" },
            { icon: "activity", name: "Type", title: "Private Tour" },
            { icon: "users", name: "Group Size", title: "Private (1–15 Pax)" },
            { icon: "globe", name: "Languages", title: "English" },
            { icon: "dollar", name: "Start Price", title: formatStartPrice("private-nusa-lembongan-tour") },
        ],

        highlightsData: [
            {
                icon: "car",
                title: "Private Hotel Pick-Up & Fast Boat",
                desc: "Private transfer and fast boat to Nusa Lembongan."
            },
            {
                icon: "map",
                title: "Explore Iconic Island Spots",
                desc: "Visit Devil’s Tear, Dream Beach, and Yellow Bridge."
            },
            {
                icon: "snorkel",
                title: "Optional Snorkeling",
                desc: "Snorkel at Manta Bay or Crystal Bay."
            },
        ],

        itineraryData: [
            {
                time: "08:00 AM",
                title: "Hotel Pick-Up",
                desc: "Private pick-up from your hotel in Bali and transfer to Sanur harbor."
            },
            {
                time: "09:00 AM",
                title: "Fast Boat to Nusa Lembongan",
                desc: "Enjoy a comfortable fast boat ride to Nusa Lembongan."
            },
            {
                time: "09:45 AM",
                title: "Arrival & Island Exploration",
                desc: "Meet your private driver and begin exploring the island."
            },
            {
                time: "10:00 AM",
                title: "Visit Devil’s Tear & Dream Beach",
                desc: "Discover dramatic ocean waves and beautiful white sand beaches."
            },
            {
                time: "12:00 PM",
                title: "Visit Yellow Bridge",
                desc: "Explore the iconic Yellow Bridge connecting Lembongan and Ceningan."
            },
            {
                time: "01:30 PM",
                title: "Optional Snorkeling",
                desc: "Upgrade with snorkeling at Manta Bay or Crystal Bay."
            },
            {
                time: "03:30 PM",
                title: "Return Boat to Bali",
                desc: "Transfer back to the harbor for your fast boat to Sanur."
            },
            {
                time: "04:30 PM",
                title: "Drop-Off at Hotel",
                desc: "Arrive in Bali and private transfer back to your hotel."
            },
        ],

        inclusionsData: {
            included: [
                "Private Air-Conditioned Car & Driver",
                "English-Speaking Local Guide",
                "Hotel pick-up & drop-off in Bali",
                "Return fast boat ticket",
                "All entrance tickets & Parking Fees",
                "Government Island Retribution Fee (IDR 25,000 / person)",
                "Full Travel Insurance Coverage Throughout the Trip",
                "Mineral water",
                "Snorkeling equipment (if option selected)",
            ],
            excluded: [
                "Meals",
                "Personal Expenses",
                "Optional add-on activities",
            ],
        },

        faqData: [
            {
                id: 1,
                title: "Is this a fully private tour?",
                desc: "Yes, this is a fully private tour including private hotel transfers and island exploration."
            },
            {
                id: 2,
                title: "Does the tour include snorkeling?",
                desc: "Snorkeling is optional and can be added to the package at Manta Bay or Crystal Bay."
            },
            {
                id: 3,
                title: "How long is the tour duration?",
                desc: "The tour lasts approximately 8–9 hours including transfers and boat ride."
            },
            {
                id: 4,
                title: "What should I bring?",
                desc: "Bring sunscreen, sunglasses, swimwear, towel, and comfortable footwear."
            },
            {
                id: 5,
                title: "Is hotel pick-up included?",
                desc: "Yes, hotel pick-up and drop-off in Bali are included in the package."
            },
        ],
    },
];