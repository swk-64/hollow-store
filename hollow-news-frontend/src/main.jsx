import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { RouterProvider } from "react-router-dom";
import './index.css';
import { AuthProvider } from './providers/AuthProvider';
import { UIProvider } from './providers/UIProvider';
import { CartProvider } from './providers/CartProvider';

import router from "./router";

createRoot(document.getElementById('root')).render(
  <StrictMode>
          <UIProvider>
              <AuthProvider>
                  <CartProvider>
                      <RouterProvider router={router} />
                  </CartProvider>
              </AuthProvider>
          </UIProvider>
  </StrictMode>,
)
