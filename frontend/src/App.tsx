import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { AppShell } from "./AppShell";
import { ChatPage } from "./ChatPage";
import { DealPage } from "./DealPage";
import { ListingPage } from "./ListingPage";
import { MarketPage } from "./pages";
import { SellPage } from "./SellPage";
import { StoreProvider } from "./store";

export default function App() {
  return (
    <StoreProvider>
      <BrowserRouter>
        <AppShell>
          <Routes>
            <Route path="/" element={<MarketPage />} />
            <Route path="/sell" element={<SellPage />} />
            <Route path="/listing/:id" element={<ListingPage />} />
            <Route path="/listing/:id/chat" element={<ChatPage />} />
            <Route path="/deal/:id" element={<DealPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </AppShell>
      </BrowserRouter>
    </StoreProvider>
  );
}
