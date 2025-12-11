import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Ruler } from 'lucide-react'

export const SizeGuide = () => {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="ghost" size="sm" className="editorial-text h-auto p-0 hover:bg-transparent hover:text-primary">
          <Ruler className="h-3 w-3 mr-1.5" />
          Size Guide
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="font-serif text-3xl mb-2">Size Guide</DialogTitle>
          <DialogDescription className="editorial-text text-xs">
            Find your perfect fit
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-8 mt-6">
          {/* Tops & Dresses */}
          <div>
            <h3 className="font-serif text-xl mb-4">Tops & Dresses</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-3 editorial-text text-xs">Size</th>
                    <th className="text-center py-3 editorial-text text-xs">Bust (in)</th>
                    <th className="text-center py-3 editorial-text text-xs">Waist (in)</th>
                    <th className="text-center py-3 editorial-text text-xs">Hips (in)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b">
                    <td className="py-3">XS</td>
                    <td className="text-center">31-32</td>
                    <td className="text-center">24-25</td>
                    <td className="text-center">34-35</td>
                  </tr>
                  <tr className="border-b">
                    <td className="py-3">S</td>
                    <td className="text-center">33-34</td>
                    <td className="text-center">26-27</td>
                    <td className="text-center">36-37</td>
                  </tr>
                  <tr className="border-b">
                    <td className="py-3">M</td>
                    <td className="text-center">35-36</td>
                    <td className="text-center">28-29</td>
                    <td className="text-center">38-39</td>
                  </tr>
                  <tr className="border-b">
                    <td className="py-3">L</td>
                    <td className="text-center">37-39</td>
                    <td className="text-center">30-32</td>
                    <td className="text-center">40-42</td>
                  </tr>
                  <tr className="border-b">
                    <td className="py-3">XL</td>
                    <td className="text-center">40-42</td>
                    <td className="text-center">33-35</td>
                    <td className="text-center">43-45</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Bottoms */}
          <div>
            <h3 className="font-serif text-xl mb-4">Bottoms</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-3 editorial-text text-xs">Size</th>
                    <th className="text-center py-3 editorial-text text-xs">Waist (in)</th>
                    <th className="text-center py-3 editorial-text text-xs">Hips (in)</th>
                    <th className="text-center py-3 editorial-text text-xs">Inseam (in)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b">
                    <td className="py-3">24</td>
                    <td className="text-center">24</td>
                    <td className="text-center">34</td>
                    <td className="text-center">30-32</td>
                  </tr>
                  <tr className="border-b">
                    <td className="py-3">25</td>
                    <td className="text-center">25</td>
                    <td className="text-center">35</td>
                    <td className="text-center">30-32</td>
                  </tr>
                  <tr className="border-b">
                    <td className="py-3">26</td>
                    <td className="text-center">26</td>
                    <td className="text-center">36</td>
                    <td className="text-center">30-32</td>
                  </tr>
                  <tr className="border-b">
                    <td className="py-3">27</td>
                    <td className="text-center">27</td>
                    <td className="text-center">37</td>
                    <td className="text-center">30-32</td>
                  </tr>
                  <tr className="border-b">
                    <td className="py-3">28</td>
                    <td className="text-center">28</td>
                    <td className="text-center">38</td>
                    <td className="text-center">30-32</td>
                  </tr>
                  <tr className="border-b">
                    <td className="py-3">29</td>
                    <td className="text-center">29</td>
                    <td className="text-center">39</td>
                    <td className="text-center">30-32</td>
                  </tr>
                  <tr className="border-b">
                    <td className="py-3">30</td>
                    <td className="text-center">30</td>
                    <td className="text-center">40</td>
                    <td className="text-center">30-32</td>
                  </tr>
                  <tr className="border-b">
                    <td className="py-3">32</td>
                    <td className="text-center">32</td>
                    <td className="text-center">42</td>
                    <td className="text-center">30-32</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Measurement Guide */}
          <div className="bg-muted/30 p-6">
            <h3 className="font-serif text-xl mb-4">How to Measure</h3>
            <div className="space-y-3 text-sm">
              <div>
                <strong className="editorial-text text-xs">Bust:</strong> Measure around the fullest part of your bust
              </div>
              <div>
                <strong className="editorial-text text-xs">Waist:</strong> Measure around the narrowest part of your waist
              </div>
              <div>
                <strong className="editorial-text text-xs">Hips:</strong> Measure around the fullest part of your hips
              </div>
              <div>
                <strong className="editorial-text text-xs">Inseam:</strong> Measure from crotch to ankle
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}