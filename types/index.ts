export interface Product {
  _id: string;
  name: string;
  category: string;
  price: number;
  description: string;
  quantity: number;
  image: string;
  availability: boolean;
  netWeight: string;
}


export interface Category {
  id: number;
  name: string;
  slug: string;
  icon: React.ElementType;
  image: string;
  color: string;
  bgColor: string;
  textColor: string;
  itemCount: number;
}
