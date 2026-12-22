/**
 * MahaFlame Restaurant - Static Data Store
 * Converted to pure JavaScript (ES6+)
 */

const MENU_ITEMS = [
  {
    id: 'mutton-biryani',
    name: 'Mutton Biryani',
    description: 'Slow-cooked succulent mutton chunks nestled in aromatic Seeraga Samba rice with authentic spices.',
    price: 650,
    category: 'South Indian',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAab3M9Cdm3HgwZPshibtSjQ3tCXL-pzsccXV8ouYYusqcPLmwzb6AfABZy0IPgYqL3Jlj9NsF7lJpTwMwVKa8nfDmcAmawL1hZxWfldXi1QgkWNVtdDSvxAih8B4IPxw7615u4EPCMrkPUnkxovjs36f3FhC-XTGDAZgOWiSZ13o9fDK2cs2hoW6LQc51YXQiRkWVwYPF0ieZABRdpsI4Zajp8jxLyX5JC9VzWdbkPS4lGQFqGVVD1XxNIELLUmPfD1HnHSvGS188',
    isVeg: false,
    tag: 'Signature Dish'
  },
  {
    id: 'chicken-biryani',
    name: 'Chicken Biryani',
    description: 'Slow-cooked fragrant basmati rice with succulent chicken marinated in secret spices.',
    price: 545,
    category: 'South Indian',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAu2UVxBkl7dXG_VDBVLBLdzYUOpFvmzaRwy5M2JJbJKXWuhO8ZVmM3MrIhV5GmYa6viP4Kki9yDfeJ-izRVzRf0-VQYKTm2f0tQs1_5Klml_SME4OV-kvH-2QYvk_ODf_geIlrZQDyLLLqWOf_L2rW4Q0SRlJ6ke5h5aQ6wdHg14DE5VYiLJOSaQovB5XsyBOEtxLOZpXl-0e-W36j_7BNOoe-U2YQlZ9yJ4xbFYIfmG-p4kr9Epl5HRBnEMg92RL6mRJjD2YVuT8',
    isVeg: false,
    tag: 'Best Seller'
  },
  {
    id: 'butter-chicken',
    name: 'Butter Chicken',
    description: 'Charcoal-grilled chicken simmered in a velvety tomato-cream gravy with dollops of butter.',
    price: 485,
    category: 'North Indian',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCgqz8P0n8kYPswrC-L5Ih53SLVFr0eEiw5LloEoO9xtckPNxhEBe9SpwMwHt45u6ylQ2R_ZyAk3ebQfNi_MVU_qwwAALihgOkjt_hJrt4zYxTblDwEQSBWxjZ8pEwklFm-9qpkLv_NAxOCjjPGnTM-qcM59RJ6pCKJLFnvwguydPSD5wWRy-UeNvhNSb327zgWBeX_8BfXAOUUeEXkP6dR6HYK_Vn_7gg9dlITTeaYzvO92sOyV21S6CchHiPGdkf9RIfQkl_0HMg',
    isVeg: false,
    tag: 'Creamy Classics'
  },
  {
    id: 'paneer-butter-masala',
    name: 'Paneer Butter Masala',
    description: 'Cubed cottage cheese in a rich and creamy gravy infused with aromatic whole spices.',
    price: 420,
    category: 'North Indian',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAzgaIb_W1-10ExNbEbiuXGCa-fGrm_taknnLAjQr065nK8iDsm4kn9nvCXenjQ4Oe22o4S76RhL9U80IMKGKrNsuxeMmqK9T6re1Yzr9-TQEsb2NXcb-nsfdoZGaabgdx_a2bA8igxJE0ImnhL8dU4AUKAPlW69lYt84GgjJgvr6P2cA5nc50IhheumYWD_xI4atTiyIGkm6Q722SP8G3bFrNJ5md57HCw3RtM3sK9BbZjxSbBLG8pI9JYT6ji9aVn3zryRdRwThk',
    isVeg: true,
    tag: 'Vegetarian Delight'
  },
  {
    id: 'veg-fried-rice',
    name: 'Veg Fried Rice',
    description: 'Wok-tossed basmati rice with farm-fresh seasonal vegetables and subtle Himalayan herbs.',
    price: 380,
    category: 'Chinese',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDLwi9rcnpc116-MTESy-z42kf7H-Fb_qJGuT00idNkyWgaRlKbGTagHJy4qNwXVDXA_ikZl3Hb67AmhzdM4AtwYesPWTfW6By1xej0sRB2K7Z8JuJ9vuSy8TNGDA7r4TmZntVwZ2ubgQmmkvK96eB1U2Q1ycrGx6Bu_NCuvsrJcU1ZP5ChoswWmE6_UZim_FELQawqVeXBLys9m6jPlk-XJVs9iqiDNHNNQM6GO9oeRjTGMlI4HY7UUatI5sdYzccn8MJ3kdOcgVQ',
    isVeg: true,
    tag: 'Oriental Bliss'
  },
  {
    id: 'margherita-pizza',
    name: 'Margherita Pizza',
    description: 'Classic Italian sourdough base, buffalo mozzarella, and aromatic fresh basil leaves.',
    price: 520,
    category: 'Pizza',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDAOD4k_TCCzvdR4qQNi7EKbm67tWbsAC7ohkemO-mUZ8hAeKFGh3FQMirbkPoMxqvoKQeEnM2R9Qcabhrc-b6qbW3j5-kVJXui9fU0ej8VSKZaMOu_lYSaSYyGZLhlfdD62bi0jww6ciB7_mdkO-XoqrpQSZXlY0ioO6fobjf3OzsbRktGrOy73mUbofN9tchTMZs2aAraEdz68jClVT0WECFgEwdFYWaDxizsBBdQgAkkEGej-iojUlhrHznCLd6eSx0NE029cvk',
    isVeg: true,
    tag: 'Wood Fired'
  },
  {
    id: 'royal-dal-makhani',
    name: 'Royal Dal Makhani',
    description: 'Slow-cooked black lentils overnight with rich white butter and farm-fresh cream.',
    price: 350,
    category: 'North Indian',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDrpuqKuhhSxpYmAMzGUKE5JYAHXW92Hiy7UnZF8HhBKJVA3hQWUZo99w5iagwNqwbdC5XLlrl1cpirqee_lp_3QfvTnnHO4dHfhk4MGlBuV1JD7cVTHiPpOGYLlrbwnz1VsMGT3HC2PZtGqPRFyKCxCMubbTphTgdBQ--sOXxi07DsE0lau5dgp5lJMGLFQZVUAI2tgf7zyYisgKqWed1uBTGzmhiForBsYlXt5KJOapqIwbfrDXvrlKQUYu6xzFG6_YNCln1Zb9s',
    isVeg: true,
    tag: 'Heritage Favorite'
  },
  {
    id: 'tandoori-murgh',
    name: 'Tandoori Murgh',
    description: 'Classic clay-oven roasted chicken marinated in spiced Greek yogurt and tandoori masala.',
    price: 480,
    category: 'North Indian',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDFyj1rWLMB5LYLZnZdlambNJ0mzIJEosWGsJJX1hdEcPhGq4dekQQ0HmEqPsKdGWjuomg4QoT2FwQFuIURadY_YWcLlQPfK5Gvvfl6VeAGjHDZ1_XBtVFGfe2DaRJxV0i8cPXh_-leogSHMcE7CoZPhi4FMI2Dx-CKPFiIXK74HmsE04MD17LQdnQY9mbbbWeljsIKSdVJtkAUFv6g-gi6NFMAbfWA98jcWZRhZZzshyypckC2kbu9SjaMSglCnD-ed9NtM_dSMtQ',
    isVeg: false,
    tag: 'Clay Oven Glory'
  },
  {
    id: 'choco-lava',
    name: 'Choco Lava Cake',
    description: 'Decadent dark chocolate cake with a velvety molten center, served hot.',
    price: 220,
    category: 'Desserts',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCxukY7Ddr1Rl_cdO-FJGM5xhnR6Mznwu64xKGFuN8lWZjdnaDSr7QVTv9E06IiFeSZepaGkjZxff1A8yDOokG50_VbSmU-dXTiV6fqLrjbrZnlwe4B1Ko0qUmCx4XeFPbd1TPZRkES2J09-Fynzrm_sCIEO805cW9AsVgnJ4ITiT_llY3H_YRG7WhNyXI6oWT1RcJBF58kv0wXbcimgCs_ykAkFS8LBtipVw3OnfLIgiJodqM2EyjccXzg2DPs-hc34tpPoYRwDtY',
    isVeg: true,
    tag: 'Sweet Decadence'
  },
  {
    id: 'gulab-jamun',
    name: 'Royal Gulab Jamun',
    description: 'Three golden-brown dumplings soaked in a shimmering saffron and cardamom infused syrup.',
    price: 180,
    category: 'Desserts',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC6Rq1AMGOgQeKa9ns9V7VNmGcGIs_0al8QC4J_4p22up5_wMYIgxb_-ErH88nulG2RODeLVEacxpY7md-Hyx-JobQjwj_C7LR0MdwnUev0kAMUPK4lc6Mmmm60BvuAdvNpzi0vHrrV2ILbuaD0rpxZhxbN0tiUsKWunLuZE74WUQ39nnQE17HrSXQDLDDdKwPMLEYjFeRLggxisVOPdqq5PrTUL7JYWjdgdVoLQqG8MPwtfOxfsG90shfI1-fReKLY6FWF9cwBEN0',
    isVeg: true,
    tag: 'Classic Heritage'
  }
];

const SPECIAL_OFFERS = [
  {
    id: 'combo',
    title: 'Weekend Family Combo',
    description: 'A grand feast for four, featuring our signature starters and main course platters.',
    action: 'CLAIM OFFER',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAQ2a527yty69KHUejJNmHovlzPuZtViRxZOhxzwCnKQh6N6IJ8IXXWLpRI1qUDXXbCRcw6QHGHRenYfacWHHz1rAXAr2KYAhBuafB62Whp6PJE4OAsTCYgAX5yHnWlZ3cQuA3G-u2FYLA278UuIzlPYrwNfs99ewIuTkHH6H8S4KKyFwCezQHghQtErf63aqI84rWqzeIaN4zjuXDl0d-WObFAhmpoMktRWVxNiJSJjQbKuyCDUUVPZlj9JPym18QdHjEjDdBci0g'
  },
  {
    id: 'pizza-deal',
    title: 'Buy 2 Pizzas Get 1 Free',
    description: 'Authentic tandoori-fired fusion pizzas.',
    action: 'LIMITED'
  },
  {
    id: 'family-discount',
    title: '15% Discount on Family Meals',
    description: 'Weekday special for groups of 6 and above.',
    action: 'BOOK NOW',
    badge: '15%'
  }
];

const CUSTOMER_REVIEWS = [
  {
    id: 'review-1',
    author: 'RAJESH KUMAR',
    role: 'Food Critic',
    rating: 5,
    text: 'The Chicken Biryani is absolutely divine. It’s hard to find such authentic taste outside of home. The ambiance is regal yet very comfortable.'
  },
  {
    id: 'review-2',
    author: 'PRIYA SHARMA',
    role: 'Local Resident',
    rating: 5,
    text: 'MahaFlame is our go-to for family celebrations. The service is impeccable and the Butter Chicken is the best in the city!'
  },
  {
    id: 'review-3',
    author: 'ANIRUDH S.',
    role: 'Gastronome',
    rating: 5,
    text: 'Stately and serene environment. The Paneer Butter Masala has this velvety smoothness that is unmatched. Pure sensory pleasure.'
  }
];

const INITIAL_GUEST_PROFILES = [
  {
    id: 'guest-1',
    name: 'Aravind Swamy',
    email: 'aravind@chennaifood.com',
    bio: 'Avid explorer of ancient spices. I enjoy tracing historical flavor routes and sharing slow-cooked food stories with fellow Chennai epicureans.',
    favoriteDish: 'Mutton Biryani',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
    joinedDate: '2026-05-12'
  },
  {
    id: 'guest-2',
    name: 'Meenakshi Sundaram',
    email: 'meera.s@heritage.in',
    bio: 'Interior designer obsessed with classical aesthetics and temple town food cultures. Stunned by the heritage look and the Dal Makhani at MahaFlame.',
    favoriteDish: 'Royal Dal Makhani',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200',
    joinedDate: '2026-05-24'
  },
  {
    id: 'guest-3',
    name: 'Dr. Rahul Krishnan',
    email: 'rahul.krish@care.edu',
    bio: 'Pediatrician, runner, and weekend gourmet taster. Believer in balancing active health with traditional family Sunday feasts.',
    favoriteDish: 'Tandoori Murgh',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200',
    joinedDate: '2026-06-02'
  }
];

const FREQUENTLY_ASKED_QUESTIONS = [
  {
    question: 'Do you offer home delivery?',
    answer: 'Yes, we offer home delivery within a 7km radius of our Chennai location. You can select items from the menu, place your order, and enjoy our gourmet spreads from 11:30 AM to 10:30 PM.'
  },
  {
    question: 'How do I make a reservation?',
    answer: 'Reservations can be made securely using our "Book a Table" tab. We recommend booking at least 24 hours in advance for weekend dinners and large family gatherings.'
  },
  {
    question: 'What are the vegetarian options?',
    answer: 'MahaFlame offers an extensive range of dedicated vegetarian specialties, including Paneer Butter Masala, Royal Dal Makhani, and tandoori-fired specialties, prepared in strict separation from meat dishes.'
  },
  {
    question: 'Can you host private parties?',
    answer: 'Absolutely! Our heritage dining hall accommodates up to 40 guests for exclusive birthday celebrations, traditional milestones, or corporate events with custom curated menus.'
  }
];

const RESTAURANT_SERVICES = [
  { label: 'Dine-In', icon: '🍽️' },
  { label: 'Takeaway', icon: '🛍️' },
  { label: 'Home Delivery', icon: '🛵' },
  { label: 'Family Dining', icon: '👨‍👩‍👧‍👦' },
  { label: 'Private Events', icon: '🎉' }
];
