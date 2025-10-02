"use client"

import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Button } from "@/components/ui/button"
import { categories } from "@/lib/api/products"
import { Star } from "lucide-react"

interface ProductFiltersProps {
  filters: any
  setFilters: (filters: any) => void
}

export function ProductFilters({ filters, setFilters }: ProductFiltersProps) {
  const handleReset = () => {
    setFilters({
      category: "",
      minPrice: 0,
      maxPrice: 1000,
      rating: 0,
      search: "",
      sort: "newest",
    })
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold">Filters</h3>
        <Button variant="ghost" size="sm" onClick={handleReset}>
          Reset
        </Button>
      </div>

      {/* Category */}
      <div className="space-y-3">
        <Label>Category</Label>
        <RadioGroup value={filters.category} onValueChange={(value) => setFilters({ ...filters, category: value })}>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="" id="all" />
            <Label htmlFor="all" className="font-normal cursor-pointer">
              All Categories
            </Label>
          </div>
          {categories.map((category) => (
            <div key={category} className="flex items-center space-x-2">
              <RadioGroupItem value={category.toLowerCase()} id={category} />
              <Label htmlFor={category} className="font-normal cursor-pointer">
                {category}
              </Label>
            </div>
          ))}
        </RadioGroup>
      </div>

      {/* Price Range */}
      <div className="space-y-3">
        <Label>
          Price Range: ${filters.minPrice} - ${filters.maxPrice}
        </Label>
        <Slider
          min={0}
          max={1000}
          step={10}
          value={[filters.minPrice, filters.maxPrice]}
          onValueChange={([min, max]) => setFilters({ ...filters, minPrice: min, maxPrice: max })}
          className="w-full"
        />
      </div>

      {/* Rating */}
      <div className="space-y-3">
        <Label>Minimum Rating</Label>
        <RadioGroup
          value={filters.rating.toString()}
          onValueChange={(value) => setFilters({ ...filters, rating: Number(value) })}
        >
          {[0, 4, 4.5].map((rating) => (
            <div key={rating} className="flex items-center space-x-2">
              <RadioGroupItem value={rating.toString()} id={`rating-${rating}`} />
              <Label htmlFor={`rating-${rating}`} className="font-normal cursor-pointer flex items-center gap-1">
                {rating === 0 ? (
                  "All Ratings"
                ) : (
                  <>
                    {rating}
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />& up
                  </>
                )}
              </Label>
            </div>
          ))}
        </RadioGroup>
      </div>
    </div>
  )
}
