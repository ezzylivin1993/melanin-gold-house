import { Routes, Route } from "react-router";
import SiteLayout from "./components/SiteLayout";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import Product from "./pages/Product";
import Craft from "./pages/Craft";
import ClientCare from "./pages/ClientCare";
import Checkout from "./pages/Checkout";
import Confirmation from "./pages/Confirmation";
import Track from "./pages/Track";
import Policy from "./pages/Policy";
import Admin from "./pages/Admin";
import Saved from "./pages/Saved";
import Care from "./pages/Care";
import NotFound from "./pages/NotFound";

export default function App() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/shop/:slug" element={<Product />} />
        <Route path="/our-craft" element={<Craft />} />
        <Route path="/client-care" element={<ClientCare />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/order-confirmed" element={<Confirmation />} />
        <Route path="/track" element={<Track />} />
        <Route path="/policies/:slug" element={<Policy />} />
        <Route path="/care" element={<Care />} />
        <Route path="/saved" element={<Saved />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
