import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Link } from "react-router-dom"
import { HeadlessProductCard } from "@/components/headless/HeadlessProductCard"
import type { Product } from "@/lib/supabase"

/**
 * EDITABLE UI COMPONENT - ProductCardUI
 * 
 * Este componente solo maneja la presentación del ProductCard.
 * Toda la lógica viene del HeadlessProductCard.
 * 
 * PUEDES MODIFICAR LIBREMENTE:
 * - Colores, temas, estilos
 * - Textos e idioma
 * - Layout y estructura visual
 * - Animaciones y efectos
 * - Agregar features visuales (hover effects, etc.)
 */

interface ProductCardUIProps {
  product: Product
}

export const ProductCardUI = ({ product }: ProductCardUIProps) => {
  return (
    <HeadlessProductCard product={product}>
      {(logic) => (
        <div className="group">
          <Link to={`/products/${logic.product.slug}`} className="block">
            <div className="aspect-[3/4] bg-muted mb-4 overflow-hidden relative">
              {(logic.matchingVariant?.image || (logic.product.images && logic.product.images.length > 0)) ? (
                <img
                  src={(logic.matchingVariant?.image as any) || logic.product.images![0]}
                  alt={logic.product.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-muted-foreground editorial-text text-xs">
                  No image
                </div>
              )}

              {/* Badges */}
              <div className="absolute top-3 left-3 flex flex-col gap-2">
                {logic.discountPercentage && (
                  <span className="bg-primary text-primary-foreground editorial-text text-[10px] px-2 py-1">
                    -{logic.discountPercentage}% OFF
                  </span>
                )}
                {logic.product.featured && (
                  <span className="bg-foreground text-background editorial-text text-[10px] px-2 py-1">
                    New
                  </span>
                )}
                {!logic.inStock && (
                  <span className="bg-muted-foreground text-background editorial-text text-[10px] px-2 py-1">
                    Sold Out
                  </span>
                )}
              </div>
            </div>

            <div className="space-y-2">
              <h3 className="font-serif text-lg line-clamp-2">
                {logic.product.title}
              </h3>
              {logic.product.description && (
                <p className="text-muted-foreground text-xs leading-relaxed line-clamp-2">
                  {logic.product.description.replace(/<[^>]*>/g, '')}
                </p>
              )}
            </div>
          </Link>

          <Card className="border-0 shadow-none bg-transparent p-0 mt-4">
            <CardContent className="p-0"

              {logic.hasVariants && logic.options && (
                <div className="mb-4 space-y-3">
                  {logic.options.map((opt) => (
                    <div key={opt.id}>
                      <div className="editorial-text text-[10px] text-muted-foreground mb-2">{opt.name}</div>
                      <div className="flex flex-wrap gap-2">
                        {opt.values.filter(val => logic.isOptionValueAvailable(opt.name, val)).map((val) => {
                          const isSelected = logic.selected[opt.name] === val
                          const swatch = opt.name.toLowerCase() === 'color' ? opt.swatches?.[val] : undefined

                          if (swatch) {
                            return (
                              <button
                                key={val}
                                type="button"
                                onClick={() => logic.handleOptionChange(opt.name, val)}
                                title={`${opt.name}: ${val}`}
                                className={`h-7 w-7 border-2 transition-all ${
                                  isSelected ? 'border-foreground' : 'border-border'
                                } ${logic.selected[opt.name] && !isSelected ? 'opacity-40' : ''}`}
                                style={{ 
                                  backgroundColor: swatch
                                }}
                                aria-label={`${opt.name}: ${val}`}
                              />
                            )
                          }

                          return (
                            <button
                              key={val}
                              type="button"
                              onClick={() => logic.handleOptionChange(opt.name, val)}
                              className={`border px-3 py-1.5 editorial-text text-[10px] transition-colors ${
                                isSelected 
                                  ? 'border-foreground bg-foreground text-background' 
                                  : 'border-border hover:border-foreground'
                              } ${logic.selected[opt.name] && !isSelected ? 'opacity-40' : ''}`}
                              aria-pressed={isSelected}
                              aria-label={`${opt.name}: ${val}`}
                              title={`${opt.name}: ${val}`}
                            >
                              {val}
                            </button>
                          )
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <div className="flex items-center justify-between pt-3 border-t">
                <div className="flex flex-col">
                  <span className="font-serif text-xl">
                    {logic.formatMoney(logic.currentPrice)}
                  </span>
                  {logic.currentCompareAt && logic.currentCompareAt > logic.currentPrice && (
                    <span className="text-muted-foreground text-xs line-through">
                      {logic.formatMoney(logic.currentCompareAt)}
                    </span>
                  )}
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    logic.onAddToCartSuccess()
                    logic.handleAddToCart()
                  }}
                  disabled={!logic.canAddToCart}
                  className="editorial-text hover:bg-transparent hover:text-primary disabled:opacity-50"
                >
                  {logic.inStock ? 'Add to Cart' : 'Sold Out'}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </HeadlessProductCard>
  )
}