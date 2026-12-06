import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { lazy, Suspense, useEffect } from "react";
import LottieHandel from "./components/Re-UsableCom/LottieHandel";
import { ToastContainer, toast } from "react-toastify";
import useAuth from "./zustand/auth";
import ProtectedRoute from "./components/ProtectedRoute";

// import Layout from "./Layout";
const Layout = lazy(() => import("./Layout"));
const Home = lazy(() => import("./pages/Home"));
const About = lazy(() => import("./pages/About"));
const SignUp = lazy(() => import("./pages/SignUp"));
const SignIn = lazy(() => import("./pages/SignIn"));
const Shop = lazy(() => import("./pages/Shop"));
const WishList = lazy(() => import("./pages/WishList"));
const Cart = lazy(() => import("./pages/Cart"));
const ProductsCategory = lazy(() => import("./pages/ProductsCategory"));

export default function App() {
  const restoreUserData = useAuth((s) => s.restoreUserData);

  useEffect(() => {
    restoreUserData();
  }, []);

  const router = createBrowserRouter(
    [
      {
        path: "",
        element: (
          <Suspense fallback={<LottieHandel status="main" />}>
            <Layout />
          </Suspense>
        ),
        children: [
          {
            index: true,
            element: (
              <Suspense fallback={<LottieHandel status="page" />}>
                <Home />{" "}
              </Suspense>
            ),
          },
          {
            path: "/about",
            element: (
              <Suspense fallback={<LottieHandel status="page" />}>
                {" "}
                <About />
              </Suspense>
            ),
          },
          {
            path: "sign-up",
            element: (
              <Suspense fallback={<LottieHandel status="page" />}>
                <SignUp />
              </Suspense>
            ),
          },
          {
            path: "sign-in",
            element: (
              <Suspense fallback={<LottieHandel status="page" />}>
                <SignIn />
              </Suspense>
            ),
          },
          {
            path: "wishlist",
            element: (
              <Suspense fallback={<LottieHandel status="page" />}>
                <ProtectedRoute>
                  <WishList />
                </ProtectedRoute>
              </Suspense>
            ),
          },
          {
            path: "cart",
            element: (
              <Suspense fallback={<LottieHandel status="page" />}>
                <ProtectedRoute>
                  <Cart />
                </ProtectedRoute>
              </Suspense>
            ),
          },
          {
            path: "shop",
            element: (
              <Suspense fallback={<LottieHandel status="page" />}>
                <Shop />
              </Suspense>
            ),
          },
          {
            path: "/products/:category",
            element: (
              <Suspense fallback={<LottieHandel status="page" />}>
                <ProductsCategory />
              </Suspense>
            ),
          },
        ],

        errorElement: <LottieHandel status="error" />,
      },
    ],
    {
      basename: "/final-app/",
    },
  );
  return (
    <div>
      <RouterProvider router={router} />
      <ToastContainer />
    </div>
  );
}
