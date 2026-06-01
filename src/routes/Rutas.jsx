import { Routes, Route, Navigate } from 'react-router-dom';
import { Insup, Home, Menu, Ticket, Probando, On } from '../pages';
import { AdminLayouts, PanelAd, NewCard, Pedidos } from '../admin';
import { Layout } from '../layout';
import { RoleRoute } from './RoleRoutes';

export function Rutas() {
  return (
    <Routes>
      {/* Login y registro */}
      <Route path='/' element={<On />} />
      <Route path='/n' element={<Insup />} />

      {/* Rutas protegidas admin */}
      <Route path='/admin' element={
        <RoleRoute role="admin">
          <AdminLayouts>
            <PanelAd />
          </AdminLayouts>
        </RoleRoute>
      }/>
      <Route path='/new' element={
        <RoleRoute role="admin">
          <NewCard />
        </RoleRoute>
      }/>
      <Route path='/pedidos' element={
        <RoleRoute role="admin">
          <AdminLayouts>
            <Pedidos />
          </AdminLayouts>
        </RoleRoute>
      }/>

      {/* Rutas cliente con layout */}
      <Route element={<Layout />}>
        <Route path='/home' element={<Home />} />
        <Route path='/menu/:categoria' element={<Menu />} />
        <Route path='/ticket' element={<Ticket />} />
      </Route>

      <Route path='/probando' element={<Probando />} />
      <Route path='*' element={<Navigate to="/" />} />
    </Routes>
  );
}