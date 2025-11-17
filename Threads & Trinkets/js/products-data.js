// Category structure
const categories = {
    men: {
        name: "Men",
        subcategories: ["shirts", "t-shirts", "pants", "jeans", "jackets", "suits"]
    },
    women: {
        name: "Women",
        subcategories: ["sarees", "tops", "fancy", "leggings", "dresses", "blouses"]
    },
    boys: {
        name: "Boys",
        subcategories: ["t-shirts", "shirts", "jeans", "shorts", "jackets"]
    },
    girls: {
        name: "Girls",
        subcategories: ["dresses", "tops", "skirts", "jeans", "leggings"]
    },
    accessories: {
        name: "Accessories",
        subcategories: ["bags", "watches", "jewelry", "belts", "sunglasses"]
    }
};

const products = [
    // MEN'S SHIRTS
    {
        id: 1,
        name: "Premium Cotton Shirt",
        price: 2499,
        category: "men",
        subcategory: "shirts",
        image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=400",
        images: [
            "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=600",
            "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600"
        ],
        description: "Classic formal shirt made from premium cotton. Perfect for office and formal occasions.",
        features: ["100% Cotton", "Wrinkle-Free", "Slim Fit", "Machine Washable"]
    },
    {
        id: 2,
        name: "Casual Linen Shirt",
        price: 1999,
        category: "men",
        subcategory: "shirts",
        image: "https://images.unsplash.com/photo-1620012253295-c15cc3e65df4?w=400",
        images: [
            "https://images.unsplash.com/photo-1620012253295-c15cc3e65df4?w=600"
        ],
        description: "Breathable linen shirt for casual outings. Comfortable and stylish.",
        features: ["Pure Linen", "Breathable", "Regular Fit", "Easy Care"]
    },
    
    // MEN'S T-SHIRTS
    {
        id: 3,
        name: "Classic Round Neck T-Shirt",
        price: 799,
        category: "men",
        subcategory: "t-shirts",
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400",
        images: [
            "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600"
        ],
        description: "Comfortable cotton t-shirt for everyday wear. Available in multiple colors.",
        features: ["100% Cotton", "Soft Fabric", "Regular Fit", "Machine Washable"]
    },
    {
        id: 4,
        name: "V-Neck Premium T-Shirt",
        price: 899,
        category: "men",
        subcategory: "t-shirts",
        image: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=400",
        images: [
            "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=600"
        ],
        description: "Stylish v-neck t-shirt with premium finish. Perfect for casual occasions.",
        features: ["Premium Cotton", "V-Neck Design", "Slim Fit", "Fade Resistant"]
    },
    
    // MEN'S JEANS
    {
        id: 5,
        name: "Slim Fit Denim Jeans",
        price: 2999,
        category: "men",
        subcategory: "jeans",
        image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=400",
        images: [
            "https://images.unsplash.com/photo-1542272604-787c3835535d?w=600",
            "https://images.unsplash.com/photo-1475178626620-a4d074967452?w=600"
        ],
        description: "Classic slim fit jeans with stretch comfort. Durable and stylish.",
        features: ["Premium Denim", "Stretch Fabric", "Slim Fit", "Machine Washable"]
    },
    {
        id: 6,
        name: "Regular Fit Blue Jeans",
        price: 2499,
        category: "men",
        subcategory: "jeans",
        image: "https://images.unsplash.com/photo-1604176354204-9268737828e4?w=400",
        images: [
            "https://images.unsplash.com/photo-1604176354204-9268737828e4?w=600"
        ],
        description: "Comfortable regular fit jeans for everyday wear.",
        features: ["Durable Denim", "Regular Fit", "Classic Blue", "5 Pockets"]
    },
    
    // MEN'S PANTS
    {
        id: 7,
        name: "Formal Trousers",
        price: 2199,
        category: "men",
        subcategory: "pants",
        image: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=400",
        images: [
            "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=600"
        ],
        description: "Professional formal trousers for office wear.",
        features: ["Wrinkle-Free", "Slim Fit", "Premium Fabric", "Dry Clean"]
    },
    
    // MEN'S JACKETS
    {
        id: 8,
        name: "Designer Leather Jacket",
        price: 8999,
        category: "men",
        subcategory: "jackets",
        image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400",
        images: [
            "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600",
            "https://images.unsplash.com/photo-1520975954732-35dd22299614?w=600"
        ],
        description: "Premium leather jacket with modern design.",
        features: ["Genuine Leather", "Multiple Pockets", "Comfortable Lining", "Water Resistant"]
    },
    
    // MEN'S SUITS
    {
        id: 9,
        name: "Premium Formal Suit",
        price: 15999,
        category: "men",
        subcategory: "suits",
        image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=400",
        images: [
            "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600",
            "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=600"
        ],
        description: "Tailored formal suit for the modern professional.",
        features: ["Tailored Fit", "Premium Wool", "Complete Set", "Dry Clean Only"]
    },
    
    // WOMEN'S SAREES
    {
        id: 10,
        name: "Traditional Silk Saree",
        price: 8999,
        category: "women",
        subcategory: "sarees",
        image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=400",
        images: [
            "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600"
        ],
        description: "Elegant silk saree with traditional design. Perfect for weddings and festivals.",
        features: ["Pure Silk", "Traditional Design", "Rich Colors", "Includes Blouse Piece"]
    },
    {
        id: 11,
        name: "Designer Party Saree",
        price: 6999,
        category: "women",
        subcategory: "sarees",
        image: "https://images.unsplash.com/photo-1583391733956-6c78276477e5?w=400",
        images: [
            "https://images.unsplash.com/photo-1583391733956-6c78276477e5?w=600"
        ],
        description: "Modern designer saree for parties and special occasions.",
        features: ["Designer Fabric", "Modern Design", "Easy to Drape", "Blouse Included"]
    },
    
    // WOMEN'S TOPS
    {
        id: 12,
        name: "Casual Cotton Top",
        price: 1299,
        category: "women",
        subcategory: "tops",
        image: "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=400",
        images: [
            "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=600",
            "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=600"
        ],
        description: "Comfortable cotton top for everyday wear.",
        features: ["100% Cotton", "Breathable", "Regular Fit", "Machine Washable"]
    },
    {
        id: 13,
        name: "Stylish Crop Top",
        price: 999,
        category: "women",
        subcategory: "tops",
        image: "https://images.unsplash.com/photo-1564257577-d18f0c4f8a82?w=400",
        images: [
            "https://images.unsplash.com/photo-1564257577-d18f0c4f8a82?w=600"
        ],
        description: "Trendy crop top for casual outings.",
        features: ["Soft Fabric", "Modern Design", "Comfortable Fit", "Easy Care"]
    },
    
    // WOMEN'S FANCY/DRESSES
    {
        id: 14,
        name: "Elegant Evening Dress",
        price: 4999,
        category: "women",
        subcategory: "fancy",
        image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=400",
        images: [
            "https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=600",
            "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600"
        ],
        description: "Stunning evening dress for special occasions.",
        features: ["Premium Fabric", "Elegant Design", "Comfortable Fit", "Dry Clean Only"]
    },
    {
        id: 15,
        name: "Party Wear Gown",
        price: 5999,
        category: "women",
        subcategory: "fancy",
        image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400",
        images: [
            "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600"
        ],
        description: "Glamorous gown perfect for parties and events.",
        features: ["Designer Fabric", "Flowy Design", "Comfortable", "Statement Piece"]
    },
    
    // WOMEN'S LEGGINGS
    {
        id: 16,
        name: "Cotton Leggings",
        price: 599,
        category: "women",
        subcategory: "leggings",
        image: "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=400",
        images: [
            "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=600"
        ],
        description: "Comfortable cotton leggings for daily wear.",
        features: ["Soft Cotton", "Stretchable", "High Waist", "Machine Washable"]
    },
    {
        id: 17,
        name: "Printed Leggings",
        price: 799,
        category: "women",
        subcategory: "leggings",
        image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400",
        images: [
            "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600"
        ],
        description: "Stylish printed leggings with vibrant patterns.",
        features: ["Premium Fabric", "Unique Prints", "Comfortable", "Fade Resistant"]
    },
    
    // WOMEN'S BLOUSES
    {
        id: 18,
        name: "Classic Silk Blouse",
        price: 2499,
        category: "women",
        subcategory: "blouses",
        image: "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=400",
        images: [
            "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=600"
        ],
        description: "Elegant silk blouse perfect for formal occasions.",
        features: ["100% Silk", "Elegant Design", "Comfortable Fit", "Dry Clean"]
    },
    
    // BOYS' T-SHIRTS
    {
        id: 19,
        name: "Boys Graphic T-Shirt",
        price: 599,
        category: "boys",
        subcategory: "t-shirts",
        image: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=400",
        images: [
            "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=600"
        ],
        description: "Cool graphic t-shirt for boys. Comfortable and stylish.",
        features: ["100% Cotton", "Fun Graphics", "Comfortable Fit", "Machine Washable"]
    },
    {
        id: 20,
        name: "Boys Sports T-Shirt",
        price: 699,
        category: "boys",
        subcategory: "t-shirts",
        image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=400",
        images: [
            "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=600"
        ],
        description: "Athletic t-shirt perfect for sports and active play.",
        features: ["Breathable Fabric", "Moisture Wicking", "Comfortable", "Durable"]
    },
    
    // BOYS' SHIRTS
    {
        id: 21,
        name: "Boys Casual Shirt",
        price: 1299,
        category: "boys",
        subcategory: "shirts",
        image: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=400",
        images: [
            "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=600"
        ],
        description: "Smart casual shirt for boys. Perfect for school and outings.",
        features: ["Cotton Blend", "Easy Care", "Comfortable", "Multiple Colors"]
    },
    
    // BOYS' JEANS
    {
        id: 22,
        name: "Boys Denim Jeans",
        price: 1499,
        category: "boys",
        subcategory: "jeans",
        image: "https://images.unsplash.com/photo-1582552938357-32b906df40cb?w=400",
        images: [
            "https://images.unsplash.com/photo-1582552938357-32b906df40cb?w=600"
        ],
        description: "Durable denim jeans for active boys.",
        features: ["Strong Denim", "Comfortable Fit", "Multiple Pockets", "Machine Washable"]
    },
    
    // BOYS' SHORTS
    {
        id: 23,
        name: "Boys Casual Shorts",
        price: 799,
        category: "boys",
        subcategory: "shorts",
        image: "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=400",
        images: [
            "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=600"
        ],
        description: "Comfortable shorts for summer and play.",
        features: ["Lightweight", "Breathable", "Elastic Waist", "Easy Care"]
    },
    
    // BOYS' JACKETS
    {
        id: 24,
        name: "Boys Hooded Jacket",
        price: 1999,
        category: "boys",
        subcategory: "jackets",
        image: "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=400",
        images: [
            "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=600"
        ],
        description: "Warm hooded jacket for cold weather.",
        features: ["Warm Lining", "Hood", "Zipper Closure", "Machine Washable"]
    },
    
    // GIRLS' DRESSES
    {
        id: 25,
        name: "Girls Party Dress",
        price: 1999,
        category: "girls",
        subcategory: "dresses",
        image: "https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?w=400",
        images: [
            "https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?w=600"
        ],
        description: "Beautiful party dress for special occasions.",
        features: ["Soft Fabric", "Pretty Design", "Comfortable", "Machine Washable"]
    },
    {
        id: 26,
        name: "Girls Casual Dress",
        price: 1299,
        category: "girls",
        subcategory: "dresses",
        image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=400",
        images: [
            "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=600"
        ],
        description: "Comfortable dress for everyday wear.",
        features: ["Cotton Fabric", "Cute Design", "Easy Care", "Multiple Colors"]
    },
    
    // GIRLS' TOPS
    {
        id: 27,
        name: "Girls Printed Top",
        price: 699,
        category: "girls",
        subcategory: "tops",
        image: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=400",
        images: [
            "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=600"
        ],
        description: "Trendy printed top for girls.",
        features: ["Soft Cotton", "Fun Prints", "Comfortable", "Machine Washable"]
    },
    
    // GIRLS' SKIRTS
    {
        id: 28,
        name: "Girls Pleated Skirt",
        price: 899,
        category: "girls",
        subcategory: "skirts",
        image: "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=400",
        images: [
            "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=600"
        ],
        description: "Cute pleated skirt for school and parties.",
        features: ["Pleated Design", "Comfortable", "Easy Care", "Multiple Colors"]
    },
    
    // GIRLS' JEANS
    {
        id: 29,
        name: "Girls Skinny Jeans",
        price: 1499,
        category: "girls",
        subcategory: "jeans",
        image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=400",
        images: [
            "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=600"
        ],
        description: "Stylish skinny jeans for girls.",
        features: ["Stretch Denim", "Comfortable Fit", "Trendy", "Machine Washable"]
    },
    
    // GIRLS' LEGGINGS
    {
        id: 30,
        name: "Girls Colorful Leggings",
        price: 499,
        category: "girls",
        subcategory: "leggings",
        image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400",
        images: [
            "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600"
        ],
        description: "Comfortable leggings in vibrant colors.",
        features: ["Soft Fabric", "Stretchable", "Bright Colors", "Easy Care"]
    },
    
    // ACCESSORIES
    {
        id: 31,
        name: "Luxury Handbag",
        price: 5999,
        category: "accessories",
        subcategory: "bags",
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400",
        images: [
            "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600",
            "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600"
        ],
        description: "Sophisticated handbag crafted from premium materials.",
        features: ["Premium Leather", "Multiple Compartments", "Adjustable Strap", "Gold Hardware"]
    },
    {
        id: 32,
        name: "Premium Watch",
        price: 8999,
        category: "accessories",
        subcategory: "watches",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400",
        images: [
            "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600",
            "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=600"
        ],
        description: "Elegant timepiece with precision movement.",
        features: ["Swiss Movement", "Water Resistant", "Leather Strap", "2 Year Warranty"]
    }
];

// Helper function to get similar products
function getSimilarProducts(productId, limit = 4) {
    const product = products.find(p => p.id === productId);
    if (!product) return [];
    
    // Find products in same subcategory, excluding current product
    let similar = products.filter(p => 
        p.id !== productId && 
        p.subcategory === product.subcategory
    );
    
    // If not enough, add products from same category
    if (similar.length < limit) {
        const fromCategory = products.filter(p => 
            p.id !== productId && 
            p.category === product.category &&
            !similar.includes(p)
        );
        similar = [...similar, ...fromCategory];
    }
    
    // Return limited number
    return similar.slice(0, limit);
}

// Helper function to get related products by tags
function getRelatedProducts(productId, limit = 4) {
    const product = products.find(p => p.id === productId);
    if (!product || !product.tags) return getSimilarProducts(productId, limit);
    
    // Find products with matching tags
    const related = products.filter(p => {
        if (p.id === productId || !p.tags) return false;
        return p.tags.some(tag => product.tags.includes(tag));
    });
    
    // Sort by number of matching tags
    related.sort((a, b) => {
        const aMatches = a.tags.filter(tag => product.tags.includes(tag)).length;
        const bMatches = b.tags.filter(tag => product.tags.includes(tag)).length;
        return bMatches - aMatches;
    });
    
    return related.slice(0, limit);
}
