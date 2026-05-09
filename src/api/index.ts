import { db } from "@/lib/firebase";
import { collection, addDoc, getDocs, query, orderBy, doc, updateDoc } from "firebase/firestore";

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  stock: number;
}

export const MOCK_PRODUCTS: Product[] = [
  {
    id: "smoke-detector-pro",
    name: "SmokeGuard Pro X1",
    description: "Advanced photoelectric smoke detector with 10-year battery life, voice alerts, and smart home integration. Essential for early fire detection.",
    price: 45.99,
    image: "https://images.unsplash.com/photo-1584813539806-2538b8d918c6?q=80&w=600&auto=format&fit=crop",
    stock: 150
  },
  {
    id: "co-detector-plus",
    name: "SmokeGuard CO+ Dual Sensor",
    description: "Dual sensor alarm detects both fast flaming fires and smoldering fires, plus carbon monoxide. Features a digital display.",
    price: 65.50,
    image: "https://images.unsplash.com/photo-1558000143-a609d57a22e8?q=80&w=600&auto=format&fit=crop",
    stock: 85
  }
];

export async function getProducts(): Promise<Product[]> {
  // Simulate network delay
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(MOCK_PRODUCTS);
    }, 600);
  });
}

export interface OrderData {
  name: string;
  phone: string;
  address: string;
  quantity: number;
}

export interface Order extends OrderData {
  id: string;
  date: string;
  status: string;
}

export async function placeOrder(order: OrderData): Promise<{ success: boolean; message: string; orderId?: string }> {
  try {
    const ordersRef = collection(db, "orders");
    const docRef = await addDoc(ordersRef, {
      ...order,
      date: new Date().toISOString(),
      status: "pending"
    });

    return {
      success: true,
      message: "Order placed successfully!",
      orderId: docRef.id
    };
  } catch (error) {
    console.error("Order error:", error);
    throw error;
  }
}

export async function getOrders(): Promise<Order[]> {
  try {
    const ordersRef = collection(db, "orders");
    const q = query(ordersRef, orderBy("date", "desc"));
    const snapshot = await getDocs(q);
    
    return snapshot.docs.map((doc: any) => ({
      id: doc.id,
      ...doc.data()
    })) as Order[];
  } catch (error) {
    console.error("Fetch orders error:", error);
    return [];
  }
}

export async function updateOrderStatus(orderId: string, status: string): Promise<void> {
  try {
    const orderRef = doc(db, "orders", orderId);
    await updateDoc(orderRef, { status });
  } catch (error) {
    console.error("Update order status error:", error);
    throw error;
  }
}

export interface Comment {
  id: string;
  name: string;
  email?: string;
  message: string;
  rating: number;
  createdAt: string;
}

const MOCK_COMMENTS: Comment[] = [
  {
    id: "1",
    name: "Ahmed K.",
    message: "Excellent système, très réactif !",
    rating: 5,
    createdAt: new Date().toISOString()
  }
];

export async function getComments(): Promise<Comment[]> {
  return new Promise((resolve) => setTimeout(() => resolve(MOCK_COMMENTS), 500));
}

export async function createComment(comment: Partial<Comment>): Promise<Comment> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const newComment = { ...comment, id: Math.random().toString(), createdAt: new Date().toISOString() } as Comment;
      MOCK_COMMENTS.push(newComment);
      resolve(newComment);
    }, 500);
  });
}

export async function sendContact(_data: any): Promise<{ success: boolean }> {
  return new Promise((resolve) => {
    setTimeout(() => resolve({ success: true }), 800);
  });
}
