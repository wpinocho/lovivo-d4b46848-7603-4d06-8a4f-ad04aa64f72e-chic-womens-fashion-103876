import { Button } from "@/components/ui/button"
import { ShoppingCart } from "lucide-react"
import { useCart } from "@/contexts/CartContext"
import { useCartUI } from "@/components/CartProvider"

export const FloatingCart = () => {
  const { getTotalItems } = useCart()
  const { openCart } = useCartUI()
  const totalItems = getTotalItems()

  if (totalItems === 0) return null

  return (
    <div className="fixed bottom-8 right-8 z-50">
      <Button
        onClick={openCart}
        className="h-16 w-16 bg-foreground hover:bg-foreground/90 text-background shadow-2xl group transition-all"
        size="icon"
      >
        <div className="relative">
          <ShoppingCart className="h-6 w-6 transition-transform group-hover:scale-110" />
          {totalItems > 0 && (
            <span className="absolute -top-2 -right-2 bg-primary text-primary-foreground editorial-text text-[10px] h-5 w-5 flex items-center justify-center">
              {totalItems > 99 ? '99' : totalItems}
            </span>
          )}
        </div>
      </Button>
    </div>
  )
}