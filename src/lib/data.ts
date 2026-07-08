export const categories = [
  { id: 1, name: "Pizza", slug: "pizza", image: "🍕", description: "Hand-crafted pizzas with premium toppings" },
  { id: 2, name: "Burgers", slug: "burgers", image: "🍔", description: "Juicy gourmet burgers" },
  { id: 3, name: "Pasta", slug: "pasta", image: "🍝", description: "Italian pasta perfection" },
  { id: 4, name: "Sandwiches", slug: "sandwiches", image: "🥪", description: "Fresh & hearty sandwiches" },
  { id: 5, name: "Wraps & Prathas", slug: "wraps-prathas", image: "🌯", description: "Wrapped delights" },
  { id: 6, name: "Appetizers", slug: "appetizers", image: "🍟", description: "Start your meal right" },
  { id: 7, name: "Platters", slug: "platters", image: "🍽️", description: "Shareable feast platters" },
  { id: 8, name: "Broast", slug: "broast", image: "🍗", description: "Crispy fried chicken" },
  { id: 9, name: "Drinks", slug: "drinks", image: "🥤", description: "Refreshing beverages" },
  { id: 10, name: "Ice Cream", slug: "ice-cream", image: "🍦", description: "Sweet frozen treats" },
  { id: 11, name: "Sauces", slug: "sauces", image: "🫙", description: "Flavor boosters" },
];

export const menuItems = [
  // Pizza
  { id: 1, name: "Margherita Pizza", description: "Classic tomato sauce, mozzarella, fresh basil", price: 599, categoryId: 1, isFeatured: true, isBestSeller: true, image: "https://images.unsplash.com/photo-1604382355076-af4b0eb60143?w=400&h=300&fit=crop" },
  { id: 2, name: "Pepperoni Pizza", description: "Loaded with pepperoni and extra cheese", price: 799, categoryId: 1, isBestSeller: true, image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400&h=300&fit=crop" },
  { id: 3, name: "BBQ Chicken Pizza", description: "Smoky BBQ sauce, grilled chicken, onions", price: 899, categoryId: 1, isChefRecommended: true, image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&h=300&fit=crop" },
  { id: 4, name: "Supreme Pizza", description: "All the toppings - meat & veggies", price: 999, categoryId: 1, image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&h=300&fit=crop" },
  { id: 5, name: "Veggie Delight Pizza", description: "Bell peppers, mushrooms, olives, corn", price: 699, categoryId: 1, isVegetarian: true, image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&h=300&fit=crop" },
  { id: 6, name: "Cheese Lover's Pizza", description: "Four cheese blend - mozzarella, cheddar, parmesan, gouda", price: 849, categoryId: 1, isVegetarian: true, image: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=400&h=300&fit=crop" },
  // Burgers
  { id: 7, name: "Classic Beef Burger", description: "100% beef patty, lettuce, tomato, special sauce", price: 499, categoryId: 2, isBestSeller: true, image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop" },
  { id: 8, name: "Chicken Zinger Burger", description: "Crispy chicken fillet, mayo, lettuce", price: 449, categoryId: 2, isBestSeller: true, image: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=400&h=300&fit=crop" },
  { id: 9, name: "Double Cheese Burger", description: "Double patty, double cheese, caramelized onions", price: 699, categoryId: 2, isFeatured: true, image: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=400&h=300&fit=crop" },
  { id: 10, name: "BBQ Bacon Burger", description: "Smoky bacon, BBQ sauce, onion rings", price: 749, categoryId: 2, isChefRecommended: true, image: "https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?w=400&h=300&fit=crop" },
  { id: 11, name: "Mushroom Swiss Burger", description: "Sautéed mushrooms, Swiss cheese, garlic aioli", price: 649, categoryId: 2, image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400&h=300&fit=crop" },
  { id: 12, name: "Grilled Chicken Burger", description: "Marinated grilled chicken, fresh veggies", price: 549, categoryId: 2, image: "https://images.unsplash.com/photo-1606755962773-d324e2d53014?w=400&h=300&fit=crop" },
  // Pasta
  { id: 13, name: "Creamy Alfredo Pasta", description: "Rich cream sauce, parmesan, garlic bread", price: 599, categoryId: 3, isBestSeller: true, image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400&h=300&fit=crop" },
  { id: 14, name: "Spicy Arrabbiata Penne", description: "Tomato sauce, chili flakes, garlic, herbs", price: 549, categoryId: 3, isSpicy: true, image: "https://images.unsplash.com/photo-1626844131082-256783844137?w=400&h=300&fit=crop" },
  { id: 15, name: "Chicken Carbonara", description: "Creamy egg sauce, bacon, parmesan", price: 699, categoryId: 3, isChefRecommended: true, image: "https://images.unsplash.com/photo-1612874742237-6526221588e3?w=400&h=300&fit=crop" },
  { id: 16, name: "Bolognese Pasta", description: "Slow-cooked meat sauce, parmesan", price: 649, categoryId: 3, image: "https://images.unsplash.com/photo-1551892374-ecf8754cf8b0?w=400&h=300&fit=crop" },
  // Sandwiches
  { id: 17, name: "Club Sandwich", description: "Triple-decker with chicken, egg, veggies", price: 449, categoryId: 4, isBestSeller: true, image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=400&h=300&fit=crop" },
  { id: 18, name: "Grilled Chicken Sandwich", description: "Marinated chicken, pesto, mozzarella", price: 499, categoryId: 4, image: "https://images.unsplash.com/photo-1539252554935-82da62c4e830?w=400&h=300&fit=crop" },
  { id: 19, name: "Steak Sandwich", description: "Tender steak, caramelized onions, aioli", price: 649, categoryId: 4, isChefRecommended: true, image: "https://images.unsplash.com/photo-1553909489-cd47e0907980?w=400&h=300&fit=crop" },
  // Wraps & Prathas
  { id: 20, name: "Chicken Shawarma Wrap", description: "Marinated chicken, garlic sauce, pickles", price: 399, categoryId: 5, isBestSeller: true, image: "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=400&h=300&fit=crop" },
  { id: 21, name: "Seekh Kebab Wrap", description: "Minced kebab, chutney, onions", price: 349, categoryId: 5, image: "https://images.unsplash.com/photo-1561758033-d89a9ad46330?w=400&h=300&fit=crop" },
  { id: 22, name: "Aloo Pratha", description: "Stuffed potato paratha with butter", price: 199, categoryId: 5, isVegetarian: true, image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400&h=300&fit=crop" },
  { id: 23, name: "Chicken Caesar Wrap", description: "Grilled chicken, romaine, caesar dressing", price: 449, categoryId: 5, image: "https://images.unsplash.com/photo-1551782450-a2132b4ba21d?w=400&h=300&fit=crop" },
  // Appetizers
  { id: 24, name: "Crispy Fries", description: "Golden crispy french fries with seasoning", price: 199, categoryId: 6, isBestSeller: true, image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400&h=300&fit=crop" },
  { id: 25, name: "Chicken Wings (8pc)", description: "Choice of buffalo, BBQ, or honey garlic", price: 499, categoryId: 6, isBestSeller: true, image: "https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=400&h=300&fit=crop" },
  { id: 26, name: "Mozzarella Sticks", description: "Breaded mozzarella with marinara", price: 399, categoryId: 6, isVegetarian: true, image: "https://images.unsplash.com/photo-1531749668029-2db88e4276c7?w=400&h=300&fit=crop" },
  { id: 27, name: "Onion Rings", description: "Beer-battered crispy onion rings", price: 249, categoryId: 6, isVegetarian: true, image: "https://images.unsplash.com/photo-1639024471283-03518883512d?w=400&h=300&fit=crop" },
  { id: 28, name: "Nachos Supreme", description: "Loaded nachos with cheese, jalapeños, salsa", price: 449, categoryId: 6, isSpicy: true, image: "https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?w=400&h=300&fit=crop" },
  { id: 29, name: "Chicken Nuggets (10pc)", description: "Crispy golden nuggets with dipping sauce", price: 349, categoryId: 6, image: "https://images.unsplash.com/photo-1562967914-608f82629710?w=400&h=300&fit=crop" },
  // Platters
  { id: 30, name: "Family Feast Platter", description: "Broast, wings, fries, coleslaw, dips", price: 1499, categoryId: 7, isFeatured: true, image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&h=300&fit=crop" },
  { id: 31, name: "BBQ Platter", description: "Ribs, grilled chicken, corn, fries", price: 1299, categoryId: 7, isChefRecommended: true, image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=400&h=300&fit=crop" },
  { id: 32, name: "Seafood Platter", description: "Grilled fish, prawns, calamari, rice", price: 1599, categoryId: 7, image: "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=400&h=300&fit=crop" },
  { id: 33, name: "Mixed Grill Platter", description: "Seekh kebab, tikka, boti, naan", price: 1399, categoryId: 7, isBestSeller: true, image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=400&h=300&fit=crop" },
  // Broast
  { id: 34, name: "Crispy Broast (1pc)", description: "Signature seasoned fried chicken", price: 249, categoryId: 8, isBestSeller: true, image: "https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=400&h=300&fit=crop" },
  { id: 35, name: "Crispy Broast (3pc)", description: "Three pieces with fries & coleslaw", price: 649, categoryId: 8, isBestSeller: true, image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=400&h=300&fit=crop" },
  { id: 36, name: "Crispy Broast (6pc)", description: "Family bucket with fries & dips", price: 1199, categoryId: 8, isFeatured: true, image: "https://images.unsplash.com/photo-1632778149955-e80f8ceca2e8?w=400&h=300&fit=crop" },
  { id: 37, name: "Spicy Broast (3pc)", description: "Extra spicy seasoned fried chicken", price: 699, categoryId: 8, isSpicy: true, image: "https://images.unsplash.com/photo-1569058242253-92a9c755a0ec?w=400&h=300&fit=crop" },
  // Drinks
  { id: 38, name: "Fresh Lime Soda", description: "Refreshing lime with soda & mint", price: 149, categoryId: 9, isVegetarian: true, image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=400&h=300&fit=crop" },
  { id: 39, name: "Mango Lassi", description: "Creamy mango yogurt drink", price: 199, categoryId: 9, isVegetarian: true, image: "https://images.unsplash.com/photo-1527661591475-527312dd65f5?w=400&h=300&fit=crop" },
  { id: 40, name: "Cold Coffee", description: "Chilled coffee with cream", price: 249, categoryId: 9, isVegetarian: true, image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&h=300&fit=crop" },
  { id: 41, name: "Mint Lemonade", description: "Fresh mint & lemon refreshment", price: 179, categoryId: 9, isVegetarian: true, image: "https://images.unsplash.com/photo-1621263764928-df1444c5e859?w=400&h=300&fit=crop" },
  { id: 42, name: "Soft Drinks", description: "Coke, Sprite, Fanta (can)", price: 99, categoryId: 9, isVegetarian: true, image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=400&h=300&fit=crop" },
  { id: 43, name: "Mineral Water", description: "Pure drinking water 1.5L", price: 79, categoryId: 9, isVegetarian: true, image: "https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=400&h=300&fit=crop" },
  // Ice Cream
  { id: 44, name: "Chocolate Sundae", description: "Rich chocolate ice cream with toppings", price: 299, categoryId: 10, isVegetarian: true, image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400&h=300&fit=crop" },
  { id: 45, name: "Strawberry Milkshake", description: "Creamy strawberry blend", price: 249, categoryId: 10, isVegetarian: true, image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=400&h=300&fit=crop" },
  { id: 46, name: "Vanilla Cone", description: "Classic soft serve vanilla", price: 149, categoryId: 10, isVegetarian: true, image: "https://images.unsplash.com/photo-1501443762994-82bd5dace89a?w=400&h=300&fit=crop" },
  { id: 47, name: "Mango Ice Cream", description: "Tropical mango delight", price: 249, categoryId: 10, isVegetarian: true, image: "https://images.unsplash.com/photo-1505394033641-40c6ad1178d7?w=400&h=300&fit=crop" },
  // Sauces
  { id: 48, name: "Garlic Mayo", description: "Creamy garlic mayonnaise", price: 49, categoryId: 11, isVegetarian: true, image: "https://images.unsplash.com/photo-1472476443507-c7a5948772fc?w=400&h=300&fit=crop" },
  { id: 49, name: "BBQ Sauce", description: "Smoky barbecue sauce", price: 49, categoryId: 11, isVegetarian: true, image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=400&h=300&fit=crop" },
  { id: 50, name: "Hot Sauce", description: "Fiery chili sauce", price: 49, categoryId: 11, isSpicy: true, isVegetarian: true, image: "https://images.unsplash.com/photo-1487376480913-24046456a727?w=400&h=300&fit=crop" },
  { id: 51, name: "Ranch Dip", description: "Creamy ranch dressing", price: 49, categoryId: 11, isVegetarian: true, image: "https://images.unsplash.com/photo-1534483509719-8a30d0e12fc5?w=400&h=300&fit=crop" },
];

export const deals = [
  { id: 1, title: "Family Deal", description: "2 Large Pizzas + 1.5L Drink + Garlic Bread", discount: 25, discountType: "percentage", image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&h=400&fit=crop", couponCode: "FAMILY25" },
  { id: 2, title: "Lunch Special", description: "Any Burger + Fries + Drink for just Rs.599", discount: 30, discountType: "percentage", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&h=400&fit=crop", couponCode: "LUNCH30" },
  { id: 3, title: "Pizza Lover", description: "Buy 1 Get 1 Free on Medium Pizzas", discount: 50, discountType: "percentage", image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&h=400&fit=crop", couponCode: "BOGO50" },
  { id: 4, title: "Broast Bucket", description: "6pc Broast + Fries + Coleslaw + Dips", discount: 20, discountType: "percentage", image: "https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=600&h=400&fit=crop", couponCode: "BROAST20" },
  { id: 5, title: "Student Deal", description: "20% off with valid student ID", discount: 20, discountType: "percentage", image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=600&h=400&fit=crop", couponCode: "STUDENT20" },
  { id: 6, title: "Weekend Feast", description: "Mixed Grill Platter + 4 Drinks + Dessert", discount: 15, discountType: "percentage", image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=600&h=400&fit=crop", couponCode: "WEEKEND15" },
];

export const reviews = [
  { id: 1, customerName: "Ahmed Khan", rating: 5, comment: "Best pizza in town! The crust is perfect and the toppings are generous. Will definitely order again!", isApproved: true },
  { id: 2, customerName: "Sara Ali", rating: 5, comment: "Amazing burgers! Juicy, flavorful, and always fresh. The delivery is super fast too.", isApproved: true },
  { id: 3, customerName: "Usman Malik", rating: 4, comment: "Great food quality and reasonable prices. The broast is crispy and perfectly seasoned.", isApproved: true },
  { id: 4, customerName: "Fatima Noor", rating: 5, comment: "Love the family deals! Perfect for weekend gatherings. The mixed grill platter is a must-try.", isApproved: true },
  { id: 5, customerName: "Bilal Hassan", rating: 5, comment: "Outstanding service and delicious food. The BBQ chicken pizza is my absolute favorite!", isApproved: true },
  { id: 6, customerName: "Ayesha Siddiqui", rating: 4, comment: "Fresh ingredients, great taste, and beautiful packaging. Highly recommended!", isApproved: true },
];

export const stats = [
  { label: "Happy Customers", value: "50,000+" },
  { label: "Orders Delivered", value: "100,000+" },
  { label: "Menu Items", value: "100+" },
  { label: "Years of Excellence", value: "10+" },
];

export const whyChooseUs = [
  { title: "Premium Quality", description: "Only the freshest ingredients sourced daily", icon: "⭐" },
  { title: "Fast Delivery", description: "Hot food delivered in 30 minutes or less", icon: "🚀" },
  { title: "Best Prices", description: "Premium food at affordable prices", icon: "💰" },
  { title: "Hygienic Kitchen", description: "100% clean and sanitized preparation", icon: "🧼" },
  { title: "24/7 Support", description: "We're here whenever you're hungry", icon: "📞" },
  { title: "Easy Ordering", description: "Order via website, app, or WhatsApp", icon: "📱" },
];
