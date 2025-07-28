// import { createBrowserRouter, createRoutesFromElements, RouterProvider, Route } from 'react-router-dom';
// import MainLayout from './layouts/MainLayout';
// import Home from '../pages/Home';

// // import NotFoundPage from './pages/NotFoundPage';
// import Partners from './components/Partners';
// import BecomeASupporter from './components/BecomeASupporter';

// const router = createBrowserRouter(
//   createRoutesFromElements(
//     <Route path="/" element={<MainLayout />}>
//       {/* Only one index route allowed */}
//       <Route index element={<Home />} />
      

//       <Route path="partners" element={<Partners />} />
//       <Route path="become-a-supporter" element={<BecomeASupporter />} />
      
//       404 catch-all
//       {/* <Route path="*" element={<NotFoundPage />} /> */}
//     </Route>
//   )
// );

// const App = () => {
//   return <RouterProvider router={router} />;
// };

// export default App;  



// src/App.tsx
import { createBrowserRouter, createRoutesFromElements, RouterProvider, Route } from 'react-router-dom';
import MainLayout from './layout/MainLayout';
import Home from './components/Home';
import Partners from './components/Partners';
import BecomeASupporter from './components/BecomeASupporter';
import NotFoundPage from './pages/NotFoundPage';

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<MainLayout />}>
      <Route index element={<Home />} />
      <Route path="partners" element={<Partners partners={[]} />} />
      <Route path="become-a-supporter" element={<BecomeASupporter />} />
      {/* 404 catch-all - uncomment when you have the component */}
      <Route path="*" element={<NotFoundPage />} />
    </Route>
  )
);

const App = () => {
  return <RouterProvider router={router} />;
};

export default App;