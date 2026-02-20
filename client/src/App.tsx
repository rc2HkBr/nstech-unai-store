import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import FastshopHome from "./pages/FastshopHome";
import FastshopProducts from "./pages/FastshopProducts";
import ProductDetail from "./pages/ProductDetail";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import OrderConfirmation from "./pages/OrderConfirmation";
import AdminDashboard from "./pages/AdminDashboard";
import PromotionsPage from "./pages/PromotionsPage";
import AccountPage from "./pages/AccountPage";

function Router() {
  // make sure to consider if you need authentication for certain routes
  return (
    <Switch>
      {/* Admin Routes */}
      <Route path="/admin">
        <AdminDashboard />
      </Route>
      <Route path="/admin/*">
        <AdminDashboard />
      </Route>
      
      {/* Nova página inicial com design Fastshop */}
      <Route path={"/"} component={FastshopHome} />
      <Route path={"/home"} component={Home} />
      
      {/* Rotas de Loja e Produtos */}
      <Route path={"/category/:slug"} component={FastshopProducts} />
      <Route path={"/shop"} component={FastshopProducts} />
      <Route path={"/products"} component={FastshopProducts} />
      <Route path={"/product/:slug"} component={ProductDetail} />
      <Route path={"/promocoes"} component={PromotionsPage} />
      
      {/* Rotas de Cliente */}
      <Route path={"/cart"} component={Cart} />
      <Route path={"/checkout"} component={Checkout} />
      <Route path={"/order-confirmation"} component={OrderConfirmation} />
      <Route path={"/account"} component={AccountPage} />
      
      <Route path={"/404"} component={NotFound} />
      {/* Final fallback route */}
      <Route component={NotFound} />
    </Switch>
  );
}

// NOTE: About Theme
// - First choose a default theme according to your design style (dark or light bg), than change color palette in index.css
//   to keep consistent foreground/background color across components
// - If you want to make theme switchable, pass `switchable` ThemeProvider and use `useTheme` hook

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider
        defaultTheme="dark"
        // switchable
      >
        <TooltipProvider>
          <Toaster position="top-right" />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
