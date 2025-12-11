import { Button } from '@/components/ui/button'
import { ArrowRight } from 'lucide-react'
import { type Collection } from '@/lib/supabase'

interface CollectionCardProps {
  collection: Collection
  onViewProducts: (collectionId: string) => void
}

export const CollectionCard = ({ collection, onViewProducts }: CollectionCardProps) => {
  return (
    <div 
      className="group cursor-pointer"
      onClick={() => onViewProducts(collection.id)}
    >
      <div className="aspect-[3/4] bg-muted overflow-hidden mb-4">
        {collection.image ? (
          <img 
            src={collection.image} 
            alt={collection.name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-muted-foreground editorial-text text-xs">
            No image
          </div>
        )}
      </div>
      
      <div className="space-y-2">
        <h3 className="font-serif text-2xl">
          {collection.name}
        </h3>
        
        {collection.description && (
          <p className="text-muted-foreground text-sm leading-relaxed">
            {collection.description}
          </p>
        )}
        
        <Button 
          variant="ghost" 
          className="editorial-text p-0 h-auto hover:bg-transparent group"
        >
          Explore
          <ArrowRight className="ml-2 h-3 w-3 transition-transform group-hover:translate-x-1" />
        </Button>
      </div>
    </div>
  )
}