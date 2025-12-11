import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { ProductCard } from '@/components/ProductCard';
import { CollectionCard } from '@/components/CollectionCard';
import { FloatingCart } from '@/components/FloatingCart';
import { NewsletterSection } from '@/components/NewsletterSection';
import { EcommerceTemplate } from '@/templates/EcommerceTemplate';
import { SizeGuide } from '@/components/SizeGuide';
import type { UseIndexLogicReturn } from '@/components/headless/HeadlessIndex';
import heroImage from '@/assets/hero-editorial.jpg';

/**
 * EDITABLE UI - IndexUI
 * 
 * Interfaz completamente editable para la página principal.
 * El agente IA puede modificar colores, textos, layout, etc.
 */

interface IndexUIProps {
  logic: UseIndexLogicReturn;
}

export const IndexUI = ({ logic }: IndexUIProps) => {
  const {
    collections,
    loading,
    loadingCollections,
    selectedCollectionId,
    filteredProducts,
    handleViewCollectionProducts,
    handleShowAllProducts,
  } = logic;

  return (
    <EcommerceTemplate 
      showCart={true}
    >
      {/* Hero Section - Editorial */}
      <section className="relative h-[85vh] overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src={heroImage}
            alt="Editorial fashion"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/40" />
        </div>
        
        <div className="relative h-full flex items-end">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 w-full">
            <div className="max-w-2xl">
              <p className="editorial-text text-white/90 mb-3">Spring 2025</p>
              <h1 className="font-serif text-6xl md:text-7xl lg:text-8xl text-white mb-6 leading-none">
                New Drops
              </h1>
              <p className="text-white/90 text-lg mb-8 max-w-lg">
                Discover our latest arrivals. Curated pieces that define contemporary elegance.
              </p>
              <div className="flex items-center gap-4">
                <Button 
                  size="lg" 
                  className="bg-white text-foreground hover:bg-white/90 editorial-text"
                  onClick={() => {
                    const section = document.getElementById('collections');
                    section?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  Shop Now
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
                <SizeGuide />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Collections Section - Trend Carousel */}
      {!loadingCollections && collections.length > 0 && (
        <section id="collections" className="py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-end justify-between mb-12">
              <div>
                <p className="editorial-text text-muted-foreground mb-2">Explore</p>
                <h2 className="font-serif text-5xl text-foreground">
                  Trending Now
                </h2>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {collections.map((collection) => (
                <CollectionCard 
                  key={collection.id} 
                  collection={collection} 
                  onViewProducts={handleViewCollectionProducts} 
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Products Section - Shoppable Lookbook */}
      <section id="products" className="py-24 bg-muted/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="editorial-text text-muted-foreground mb-2">Shop</p>
              <h2 className="font-serif text-5xl text-foreground">
                {selectedCollectionId 
                  ? collections.find(c => c.id === selectedCollectionId)?.name 
                  : 'The Edit'
                }
              </h2>
            </div>
            {selectedCollectionId && (
              <Button 
                variant="ghost" 
                onClick={handleShowAllProducts}
                className="editorial-text"
              >
                View All
              </Button>
            )}
          </div>
          
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="bg-muted rounded-lg h-80 animate-pulse"></div>
              ))}
            </div>
          ) : filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground">
                No products available.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Newsletter Section */}
      <NewsletterSection />

      <FloatingCart />
    </EcommerceTemplate>
  );
};