import './App.css'
import PageHeader from './components/PageHeader'
import ProductCard from './components/ProductCard'
import PageFooter from './components/PageFooter'

function App() {
  const storeName = "TopTouch";
  const tagLine = "Your beauty is our priority"
  const footerText = "© 2026 TopTouch. Built with React"

  const product1 = { name: "Face Moisturizer", price: "24", category: "Skincare" };
  const product2 = { name: "Coconut Hair Oil", price: "18", category: "Haircare" };
  const product3 = { name: "Matte Lipstick", price: "15", category: "Makeup" };
  const product4 = { name: "Vitamin C Serum", price: "30", category: "Skincare" };

  return (
    <div className="app-container">
      <PageHeader storeName={storeName} tagLine={tagLine} />
    
      <main className="product-grid">
        <ProductCard 
          productName={product1.name} 
          price={product1.price} 
          category={product1.category} 
        />
        <ProductCard 
          productName={product2.name} 
          price={product2.price} 
          category={product2.category} 
        />
        <ProductCard 
          productName={product3.name} 
          price={product3.price} 
          category={product3.category} 
        />
        <ProductCard 
          productName={product4.name} 
          price={product4.price} 
          category={product4.category} 
        />
      </main>
     
      <PageFooter footerText={footerText} />
    </div>
  )
}

export default App;