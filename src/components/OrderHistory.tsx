import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../lib/supabase';
import { Database } from '../lib/database.types';
import { Package, Eye } from 'lucide-react';

type Order = Database['public']['Tables']['orders']['Row'] & {
  order_items: (Database['public']['Tables']['order_items']['Row'] & {
    products: Database['public']['Tables']['products']['Row'] | null;
  })[];
};

export function OrderHistory() {
  const { user } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [glowingImages, setGlowingImages] = useState<Set<string>>(new Set());

  useEffect(() => {
    if (user) {
      fetchOrders();
    }
  }, [user]);

  async function fetchOrders() {
    if (!user) return;

    setLoading(true);
    const { data } = await supabase
      .from('orders')
      .select(`
        *,
        order_items (
          *,
          products (*)
        )
      `)
      .eq('user_id', user.id)
      .order('created_at', { ascending: false });

    if (data) {
      setOrders(data as Order[]);
    }
    setLoading(false);
  }

  function getStatusColor(status: string) {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'confirmed':
        return 'bg-blue-100 text-blue-800';
      case 'shipped':
        return 'bg-purple-100 text-purple-800';
      case 'delivered':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  }

  function getStatusText(status: string) {
    switch (status) {
      case 'pending':
        return 'En attente';
      case 'confirmed':
        return 'Confirmée';
      case 'shipped':
        return 'Expédiée';
      case 'delivered':
        return 'Livrée';
      default:
        return status;
    }
  }

  if (loading) {
    return (
      <div className="text-center py-12">
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-yellow-600"></div>
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="text-center py-12">
        <Package className="mx-auto h-12 w-12 text-gray-400" />
        <h3 className="mt-2 text-sm font-medium text-gray-900">Aucune commande</h3>
        <p className="mt-1 text-sm text-gray-500">Vos commandes passées apparaîtront ici.</p>
      </div>
    );
  }

  return (
    <div>
      <h2 className="text-2xl font-serif text-gray-900 mb-6">Historique des Commandes</h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white shadow-sm rounded-lg border border-gray-200">
          <div className="p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Mes Commandes ({orders.length})</h3>
            <div className="space-y-4 max-h-96 overflow-y-auto">
              {orders.map((order) => (
                <div
                  key={order.id}
                  className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                    selectedOrder?.id === order.id
                      ? 'border-yellow-500 bg-yellow-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                  onClick={() => setSelectedOrder(order)}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        #{order.id.slice(-8)}
                      </p>
                      <p className="text-sm text-gray-500">
                        {new Date(order.created_at).toLocaleDateString('fr-FR')}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900">
                        {order.total_amount.toFixed(2)} €
                      </p>
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(order.status)}`}>
                        {getStatusText(order.status)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-white shadow-sm rounded-lg border border-gray-200">
          <div className="p-6">
            {selectedOrder ? (
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-4">
                  Commande #{selectedOrder.id.slice(-8)}
                </h3>

                <div className="space-y-4">
                  <div>
                    <h4 className="text-sm font-medium text-gray-900 mb-2">Adresse de livraison</h4>
                    <p className="text-sm text-gray-600">{selectedOrder.shipping_address}</p>
                  </div>

                  <div>
                    <h4 className="text-sm font-medium text-gray-900 mb-2">Articles ({selectedOrder.order_items.length})</h4>
                    <div className="space-y-2">
                      {selectedOrder.order_items.map((item) => (
                        <div key={item.id} className="flex items-center space-x-3">
                          {item.products && (
                            <img
                              src={item.products.image_url}
                              alt={item.products.name}
                              onClick={() => {
                                const newGlowing = new Set(glowingImages);
                                if (newGlowing.has(item.id)) {
                                  newGlowing.delete(item.id);
                                } else {
                                  newGlowing.add(item.id);
                                }
                                setGlowingImages(newGlowing);
                              }}
                              className={`h-12 w-12 rounded object-cover cursor-pointer transition-all duration-300 ${
                                glowingImages.has(item.id) ? 'image-glow' : ''
                              }`}
                            />
                          )}
                          <div className="flex-1">
                            <p className="text-sm font-medium text-gray-900">
                              {item.products?.name || 'Produit supprimé'}
                            </p>
                            <p className="text-sm text-gray-500">
                              Quantité: {item.quantity} × {item.price.toFixed(2)} €
                            </p>
                          </div>
                          <p className="text-sm font-medium text-gray-900">
                            {(item.quantity * item.price).toFixed(2)} €
                          </p>
                        </div>
                      ))}
                    </div>
                    <div className="border-t border-gray-200 pt-2 mt-2">
                      <p className="text-sm font-medium text-gray-900 text-right">
                        Total: {selectedOrder.total_amount.toFixed(2)} €
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center py-12">
                <Eye className="mx-auto h-12 w-12 text-gray-400" />
                <h3 className="mt-2 text-sm font-medium text-gray-900">Sélectionnez une commande</h3>
                <p className="mt-1 text-sm text-gray-500">Cliquez sur une commande pour voir les détails.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
