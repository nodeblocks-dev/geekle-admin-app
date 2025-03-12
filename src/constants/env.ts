export const serviceEndpoints = {
  user:
    import.meta.env.VITE_USER_ADMIN_SERVICE ||
    'https://user-admin-service-u4q6fb7vaq-an.a.run.app',
  auth:
    import.meta.env.VITE_AUTH_ADMIN_SERVICE ||
    'https://auth-admin-service-u4q6fb7vaq-an.a.run.app',
  organization:
    import.meta.env.VITE_ORGANIZATION_ADMIN_SERVICE ||
    'https://organization-admin-service-u4q6fb7vaq-an.a.run.app',
  catalog:
    import.meta.env.VITE_CATALOG_ADMIN_SERVICE ||
    'https://catalog-admin-service-u4q6fb7vaq-an.a.run.app',
  chat:
    import.meta.env.VITE_CHAT_ADMIN_SERVICE ||
    'https://chat-admin-service-u4q6fb7vaq-an.a.run.app',
  order:
    import.meta.env.VITE_ORDER_ADMIN_SERVICE ||
    'https://order-admin-service-u4q6fb7vaq-an.a.run.app',
};
