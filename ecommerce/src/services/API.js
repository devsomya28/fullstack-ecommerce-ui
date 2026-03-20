const BASE_URL = 'https://fakestoreapi.com'

// Fetch all products
export const fetchProducts = async () => {
  try {
    const response = await fetch(`${BASE_URL}/products`)
    if (!response.ok) throw new Error('Failed to fetch products')
    return await response.json()
  } catch (error) {
    console.error('Error fetching products:', error)
    throw error
  }
}

// Fetch single product by ID
export const fetchProductById = async (id) => {
  try {
    const response = await fetch(`${BASE_URL}/products/${id}`)
    if (!response.ok) throw new Error('Failed to fetch product')
    return await response.json()
  } catch (error) {
    console.error('Error fetching product:', error)
    throw error
  }
}

// Fetch all categories
export const fetchCategories = async () => {
  try {
    const response = await fetch(`${BASE_URL}/products/categories`)
    if (!response.ok) throw new Error('Failed to fetch categories')
    return await response.json()
  } catch (error) {
    console.error('Error fetching categories:', error)
    throw error
  }
}

// Fetch products by category
export const fetchProductsByCategory = async (category) => {
  try {
    const response = await fetch(`${BASE_URL}/products/category/${category}`)
    if (!response.ok) throw new Error('Failed to fetch category products')
    return await response.json()
  } catch (error) {
    console.error('Error fetching category products:', error)
    throw error
  }
}

// Fetch limited products (for featured section)
export const fetchFeaturedProducts = async (limit = 8) => {
  try {
    const response = await fetch(`${BASE_URL}/products?limit=${limit}`)
    if (!response.ok) throw new Error('Failed to fetch featured products')
    return await response.json()
  } catch (error) {
    console.error('Error fetching featured products:', error)
    throw error
  }
}
