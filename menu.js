const express = require('express');
const router  = express.Router();

const menuData = {
  starters: [
    { id:1, name:'Truffle Arancini',    description:'Crispy risotto balls with black truffle & parmesan', price:12.99, badge:"Chef's Pick", emoji:'🧀', veg:true },
    { id:2, name:'Seared Scallops',     description:'Pan-seared scallops with cauliflower purée & pancetta crisp', price:18.99, badge:'Popular', emoji:'🫗', veg:false },
    { id:3, name:'Burrata Salad',       description:'Fresh burrata, heirloom tomatoes, basil oil & fleur de sel', price:14.99, badge:'', emoji:'🥗', veg:true },
    { id:4, name:'French Onion Soup',   description:'Classic slow-cooked onion broth topped with gruyère crouton', price:11.99, badge:'', emoji:'🍲', veg:true },
  ],
  mains: [
    { id:5, name:'Wagyu Beef Tenderloin', description:'A5 Wagyu with truffle jus, roasted bone marrow & seasonal greens', price:64.99, badge:'Signature', emoji:'🥩', veg:false },
    { id:6, name:'Lobster Thermidor',    description:'Half Atlantic lobster with brandy cream, herbs & gratin', price:54.99, badge:'Bestseller', emoji:'🦞', veg:false },
    { id:7, name:'Duck Confit',          description:'Slow-cooked duck leg, Puy lentils, cherry reduction', price:34.99, badge:'', emoji:'🍗', veg:false },
    { id:8, name:'Wild Mushroom Risotto',description:'Arborio rice with porcini, shiitake & white truffle oil', price:26.99, badge:'Veg Special', emoji:'🍄', veg:true },
    { id:9, name:'Sea Bass en Papillote',description:'Whole sea bass baked in parchment with fennel & capers', price:38.99, badge:'', emoji:'🐟', veg:false },
  ],
  desserts: [
    { id:10, name:'Crème Brûlée',    description:'Tahitian vanilla custard with caramelised sugar crust', price:10.99, badge:'Classic', emoji:'🍮', veg:true },
    { id:11, name:'Chocolate Fondant',description:'Dark 70% valrhona fondant with salted caramel ice cream', price:12.99, badge:'Popular', emoji:'🍫', veg:true },
    { id:12, name:'Tarte Tatin',     description:'Caramelised apple tart with crème fraîche', price:11.99, badge:'', emoji:'🥧', veg:true },
  ],
  drinks: [
    { id:13, name:'Château Margaux 2018', description:'Premier Grand Cru Classé, Bordeaux — 750ml', price:220.00, badge:'Fine Wine', emoji:'🍷', veg:true },
    { id:14, name:'House Champagne',      description:'Moët & Chandon Brut Impérial — 750ml', price:85.00, badge:'', emoji:'🥂', veg:true },
    { id:15, name:'Signature Cocktail',   description:'Rose water, elderflower, gin, cucumber & tonic', price:14.99, badge:'House Special', emoji:'🍸', veg:true },
    { id:16, name:'San Pellegrino',       description:'Sparkling Water — 750ml', price:5.99, badge:'', emoji:'💧', veg:true },
  ]
};

router.get('/',           (req, res) => res.json({ success:true, data: menuData }));
router.get('/:category',  (req, res) => {
  const cat = req.params.category.toLowerCase();
  if (!menuData[cat]) return res.status(404).json({ success:false, message:`Category '${cat}' not found.` });
  res.json({ success:true, data: menuData[cat] });
});

// Add rating to menu item
router.post('/item/:id/rating', (req, res) => {
  const id = parseInt(req.params.id);
  const { rating, comment } = req.body;
  
  if (!rating || rating < 1 || rating > 5) {
    return res.status(400).json({ success: false, message: 'Rating must be between 1 and 5' });
  }
  
  const allItems = Object.values(menuData).flat();
  const item = allItems.find(item => item.id === id);
  
  if (!item) {
    return res.status(404).json({ success: false, message: 'Item not found' });
  }
  
  // Initialize ratings array if it doesn't exist
  if (!item.ratings) {
    item.ratings = [];
  }
  
  // Add new rating
  item.ratings.push({
    rating: parseInt(rating),
    comment: comment || '',
    date: new Date().toISOString()
  });
  
  // Calculate average rating
  const avgRating = item.ratings.reduce((sum, r) => sum + r.rating, 0) / item.ratings.length;
  item.averageRating = parseFloat(avgRating.toFixed(1));
  
  res.json({ 
    success: true, 
    message: 'Rating added successfully',
    data: { averageRating: item.averageRating, totalRatings: item.ratings.length }
  });
});

module.exports = router;
