// Generado desde contracts/openapi.yaml con `npm run api:generate`. No editar a mano.

export interface paths {
    "/auth/register": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Crea una cuenta y envía al correo un enlace para confirmarlo. La respuesta es la misma si el correo ya tiene cuenta: entonces no cambia nada y al correo le llega un aviso con un enlace para cambiar la contraseña. */
        post: operations["register"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/auth/login": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Abre una sesión con correo y contraseña. */
        post: operations["login"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/auth/refresh": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Entrega un token de acceso nuevo y cambia el de renovación. Presentar un token de renovación ya usado cierra la sesión entera. */
        post: operations["refreshSession"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/auth/logout": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Cierra la sesión de ese token de renovación. Sin efecto si ya estaba cerrada. */
        post: operations["logout"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/auth/email-verification": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Confirma el correo con el código del enlace que se envió. */
        post: operations["verifyEmail"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/auth/email-verification/resend": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Vuelve a enviar el enlace para confirmar el correo, si falta confirmarlo. */
        post: operations["resendEmailVerification"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/auth/password-reset/request": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Envía un enlace para elegir otra contraseña. La respuesta es la misma si el correo no tiene cuenta. */
        post: operations["requestPasswordReset"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/auth/password-reset": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Pone la contraseña nueva con el código del enlace y cierra todas las sesiones de la cuenta. También deja el correo confirmado. */
        post: operations["resetPassword"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/auth/password": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Cambia la contraseña conociendo la actual y cierra las demás sesiones; esta sigue. */
        post: operations["changePassword"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/auth/me": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** La cuenta de la sesión. */
        get: operations["getMe"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/tenants": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Empresas en las que el usuario tiene una membresía activa. */
        get: operations["listTenants"];
        put?: never;
        /** Crea una empresa; quien la crea queda como OWNER y la empresa entra en su cuenta (Gratis y activa si es la primera). Cada cuenta lleva una sola empresa, con cualquier plan: si ya tiene una, 403 COMPANY_LIMIT_REACHED. */
        post: operations["createTenant"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/tenants/current": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Empresa activa de la petición y rol del usuario en ella. */
        get: operations["getCurrentTenant"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/tenants/current/subscription": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Suscripción de la empresa activa: el plan, el estado, la vigencia y el consumo de la cuenta que la paga, si hoy puede emitir y los submódulos de comprobantes de la empresa. Cualquier rol de la empresa la lee. Una empresa sin cuenta (creada fuera de la API) responde 404. */
        get: operations["getCurrentTenantSubscription"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/taxpayers": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Emisores de la empresa activa. */
        get: operations["listTaxpayers"];
        put?: never;
        /** Da de alta un emisor. Requiere rol OWNER o ADMIN. */
        post: operations["createTaxpayer"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/taxpayers/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Un emisor de la empresa activa. */
        get: operations["getTaxpayer"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        /** Cambia el teléfono de un emisor; los demás datos no se cambian después del alta. Vale para los comprobantes que se emitan desde ahora. Requiere rol OWNER o ADMIN. */
        patch: operations["updateTaxpayer"];
        trace?: never;
    };
    "/taxpayers/{id}/production-readiness": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Qué tiene y qué le falta al emisor para pasar a producción. */
        get: operations["getProductionReadiness"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/taxpayers/{id}/production-activation": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Pasa el emisor a producción. Requiere rol OWNER, un certificado vigente, al menos un comprobante autorizado por el SRI en el ambiente de pruebas y la declaración de que el SRI habilitó el RUC para producción. Repetirla no cambia nada. */
        post: operations["activateProduction"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/taxpayers/{taxpayerId}/establishments": {
        parameters: {
            query?: never;
            header?: {
                /** @description Empresa activa. Opcional si el usuario pertenece a una sola; obligatoria si pertenece a varias (400 TENANT_REQUIRED). Una empresa ajena o inexistente responde 403 TENANT_FORBIDDEN. Con una API key es opcional y, si se envía, tiene que ser la empresa de la key (si no, 403 TENANT_FORBIDDEN). */
                "X-Tenant-Id"?: components["parameters"]["TenantId"];
            };
            path: {
                taxpayerId: string;
            };
            cookie?: never;
        };
        /** Establecimientos del emisor, ordenados por código. */
        get: operations["listEstablishments"];
        put?: never;
        /** Crea un establecimiento del emisor. Requiere rol OWNER o ADMIN. */
        post: operations["createEstablishment"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/emission-points": {
        parameters: {
            query?: never;
            header?: {
                /** @description Empresa activa. Opcional si el usuario pertenece a una sola; obligatoria si pertenece a varias (400 TENANT_REQUIRED). Una empresa ajena o inexistente responde 403 TENANT_FORBIDDEN. Con una API key es opcional y, si se envía, tiene que ser la empresa de la key (si no, 403 TENANT_FORBIDDEN). */
                "X-Tenant-Id"?: components["parameters"]["TenantId"];
            };
            path?: never;
            cookie?: never;
        };
        /** Puntos de emisión de un establecimiento, ordenados por código. */
        get: operations["listEmissionPoints"];
        put?: never;
        /** Crea un punto de emisión en un establecimiento. Requiere rol OWNER o ADMIN. */
        post: operations["createEmissionPoint"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/catalogs/identification-types": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Tipos de identificación del comprador (ficha técnica, tabla 6). */
        get: operations["listIdentificationTypes"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/catalogs/payment-methods": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Formas de pago con su vigencia (ficha técnica, tabla 24). */
        get: operations["listPaymentMethods"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/catalogs/tax-rates": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Tarifas de impuesto por código (ficha técnica, tablas 16 y 17). */
        get: operations["listTaxRates"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/customers": {
        parameters: {
            query?: never;
            header?: {
                /** @description Empresa activa. Opcional si el usuario pertenece a una sola; obligatoria si pertenece a varias (400 TENANT_REQUIRED). Una empresa ajena o inexistente responde 403 TENANT_FORBIDDEN. Con una API key es opcional y, si se envía, tiene que ser la empresa de la key (si no, 403 TENANT_FORBIDDEN). */
                "X-Tenant-Id"?: components["parameters"]["TenantId"];
            };
            path?: never;
            cookie?: never;
        };
        /** Clientes de la empresa activa, paginados; q busca por nombre o prefijo de identificación. */
        get: operations["listCustomers"];
        put?: never;
        /** Registra un cliente. Requiere rol OWNER, ADMIN o BILLER. */
        post: operations["createCustomer"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/customers/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Un cliente de la empresa activa. */
        get: operations["getCustomer"];
        /** Actualiza un cliente activo. Requiere rol OWNER, ADMIN o BILLER. */
        put: operations["updateCustomer"];
        post?: never;
        /** Quita un cliente activo de la empresa sin borrar sus comprobantes. Requiere rol OWNER, ADMIN o BILLER. */
        delete: operations["deleteCustomer"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/products": {
        parameters: {
            query?: never;
            header?: {
                /** @description Empresa activa. Opcional si el usuario pertenece a una sola; obligatoria si pertenece a varias (400 TENANT_REQUIRED). Una empresa ajena o inexistente responde 403 TENANT_FORBIDDEN. Con una API key es opcional y, si se envía, tiene que ser la empresa de la key (si no, 403 TENANT_FORBIDDEN). */
                "X-Tenant-Id"?: components["parameters"]["TenantId"];
            };
            path?: never;
            cookie?: never;
        };
        /** Productos de la empresa activa, paginados; q busca en nombre o código. */
        get: operations["listProducts"];
        put?: never;
        /** Registra un producto o servicio. Requiere rol OWNER o ADMIN, o una API key (un sistema externo factura artículos nuevos). Una persona con rol BILLER no crea productos. */
        post: operations["createProduct"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/products/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Un producto de la empresa activa. */
        get: operations["getProduct"];
        /** Actualiza un producto activo. Requiere rol OWNER o ADMIN, o una API key. */
        put: operations["updateProduct"];
        post?: never;
        /** Quita un producto activo de la empresa sin borrar sus comprobantes. Requiere rol OWNER o ADMIN, o una API key. */
        delete: operations["deleteProduct"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/catalog-imports": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Historial de cargas desde Excel de la empresa activa, de la más reciente a la más antigua. Cualquier miembro; no admite API key. */
        get: operations["listCatalogImports"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/catalog-imports/templates/{kind}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Plantilla de Excel para cargar clientes o productos, con las listas del catálogo. Cualquier miembro; no admite API key. */
        get: operations["getCatalogImportTemplate"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/catalog-imports/{kind}/preview": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Revisa un Excel sin guardar nada: cuántos registros se crearían, se actualizarían o quedarían igual, y qué filas tienen errores. Clientes: OWNER, ADMIN o BILLER. Productos: OWNER o ADMIN. No admite API key. */
        post: operations["previewCatalogImport"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/catalog-imports/{kind}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Guarda lo revisado, todo o nada, y lo anota en el historial. Un registro que ya existe se actualiza; una celda opcional vacía conserva su dato. Mismos roles que la revisión. No admite API key. */
        post: operations["confirmCatalogImport"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/emission-points/{id}/sequence": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** Fija el próximo secuencial de un punto de emisión que aún no ha emitido comprobantes de ese tipo y ambiente. Requiere rol OWNER o ADMIN. */
        put: operations["setEmissionPointSequence"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/invoices": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Emite una factura: la calcula, le asigna secuencial y clave de acceso y la deja en RESERVED. 202 significa aceptada para procesamiento, no autorizada por el SRI. Requiere rol OWNER, ADMIN o BILLER. */
        post: operations["issueInvoice"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/credit-notes": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Emite una nota de crédito sobre una factura autorizada de la plataforma (invoiceId) o sobre una factura escrita a mano (modifiedDocument con customerId): la calcula como la factura, le asigna secuencial y clave de acceso y la deja en RESERVED. 202 significa aceptada para procesamiento, no autorizada por el SRI. Requiere rol OWNER, ADMIN o BILLER. */
        post: operations["issueCreditNote"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/debit-notes": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Emite una nota de débito sobre una factura autorizada de la plataforma (invoiceId) o sobre una factura escrita a mano (modifiedDocument con customerId): motivos con su valor y su tarifa de IVA, y un pago por el total. Le asigna secuencial y clave de acceso y la deja en RESERVED. 202 significa aceptada para procesamiento, no autorizada por el SRI. Requiere rol OWNER, ADMIN o BILLER. */
        post: operations["issueDebitNote"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/documents": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Comprobantes de la empresa activa, del más reciente al más antiguo. */
        get: operations["listDocuments"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/documents/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Un comprobante con su estado actual, totales, líneas y pagos. */
        get: operations["getDocument"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/documents/{id}/artifacts/{kind}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Descarga un artefacto del comprobante, como adjunto con el número del comprobante en el nombre. La cabecera ETag lleva su SHA-256. */
        get: operations["downloadDocumentArtifact"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/documents/{id}/deliveries": {
        parameters: {
            query?: never;
            header?: {
                /** @description Empresa activa. Opcional si el usuario pertenece a una sola; obligatoria si pertenece a varias (400 TENANT_REQUIRED). Una empresa ajena o inexistente responde 403 TENANT_FORBIDDEN. Con una API key es opcional y, si se envía, tiene que ser la empresa de la key (si no, 403 TENANT_FORBIDDEN). */
                "X-Tenant-Id"?: components["parameters"]["TenantId"];
            };
            path: {
                id: string;
            };
            cookie?: never;
        };
        /** Entregas del comprobante al receptor, la más reciente primero. */
        get: operations["listDocumentDeliveries"];
        put?: never;
        /** Pide un nuevo envío del comprobante autorizado por correo, con el RIDE y el XML autorizado adjuntos, a la dirección del cliente o a la indicada. El envío es asíncrono. Requiere rol OWNER, ADMIN o BILLER. */
        post: operations["requestDocumentDelivery"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/documents/{id}/retry": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Devuelve a la cola un comprobante que quedó a medio camino (sin firmar por falta de certificado, o sin respuesta definitiva del SRI). No cambia su estado: el procesamiento lo retoma donde está. Requiere rol OWNER, ADMIN o BILLER. */
        post: operations["retryDocument"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/documents/{id}/sri-attempts": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Llamadas al SRI hechas para el comprobante, la más reciente primero, con sus mensajes. */
        get: operations["listDocumentSriAttempts"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/certificates": {
        parameters: {
            query?: never;
            header?: {
                /** @description Empresa activa. Opcional si el usuario pertenece a una sola; obligatoria si pertenece a varias (400 TENANT_REQUIRED). Una empresa ajena o inexistente responde 403 TENANT_FORBIDDEN. Con una API key es opcional y, si se envía, tiene que ser la empresa de la key (si no, 403 TENANT_FORBIDDEN). */
                "X-Tenant-Id"?: components["parameters"]["TenantId"];
            };
            path?: never;
            cookie?: never;
        };
        /** Metadatos de los certificados de un emisor, el más reciente primero. */
        get: operations["listCertificates"];
        put?: never;
        /** Carga el certificado de firma (.p12) de un emisor y lo deja como el activo. Se guarda cifrado y nunca se devuelve. Requiere rol OWNER o ADMIN. */
        post: operations["uploadCertificate"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/webhooks/subscriptions": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Suscripciones de la empresa, sin su secreto. Requiere OWNER o ADMIN. */
        get: operations["listWebhookSubscriptions"];
        put?: never;
        /** Registra una dirección a la que avisar de lo que pasa con los comprobantes de la empresa. Requiere OWNER o ADMIN. La respuesta trae el secreto con que se firman los avisos: es la única vez que se muestra. La dirección debe ser https y de un servidor público de internet (422 WEBHOOK_URL_NOT_ALLOWED). Hasta 10 por empresa. */
        post: operations["createWebhookSubscription"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/webhooks/subscriptions/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** Cambia la dirección, los eventos o la descripción, y la apaga o la vuelve a encender. Encenderla pone a cero su cuenta de fallos (409 WEBHOOKS_DISABLED si la instalación no tiene habilitados los avisos). */
        put: operations["updateWebhookSubscription"];
        post?: never;
        /** Borra la suscripción y su historial de avisos. */
        delete: operations["deleteWebhookSubscription"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/webhooks/subscriptions/{id}/deliveries": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Avisos de la suscripción, los más recientes primero: qué se envió, qué espera un reintento y qué falló, con el código que respondió el receptor. Requiere OWNER o ADMIN. */
        get: operations["listWebhookDeliveries"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/webhooks/deliveries/{id}/retry": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Vuelve a poner en marcha un aviso que agotó sus intentos. Sale en segundos, con el mismo identificador de evento. Requiere OWNER o ADMIN. */
        post: operations["retryWebhookDelivery"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/webhooks/subscriptions/{id}/test": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Envía a la dirección un aviso de prueba (eventType webhook.test), firmado como los demás pero sin comprobante: su cuerpo lleva eventId, eventType, occurredAt, tenantId y subscriptionId. Sale por la cola de avisos en unos instantes y aparece en el historial. Se intenta una sola vez y no cuenta para apagar la suscripción. Mientras uno esté en camino no se admite otro. */
        post: operations["testWebhookSubscription"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/webhooks/subscriptions/{id}/secret": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Cambia el secreto de firma y devuelve el nuevo: es la única vez que se muestra. Durante 24 horas los avisos llevan dos firmas, la del secreto nuevo y la del anterior. */
        post: operations["rotateWebhookSecret"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api-keys": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** API keys de la empresa, sin su valor. Incluye las revocadas: primero las activas y luego por fecha de creación, la más nueva primero. Requiere OWNER o ADMIN. */
        get: operations["listApiKeys"];
        put?: never;
        /** Crea una API key para que otro sistema llame a la API. Requiere OWNER o ADMIN. La respuesta trae el valor completo (efk_...): es la única vez que se muestra. Hasta 10 activas por empresa (409 API_KEY_LIMIT); el nombre no puede repetirse entre las activas, sin distinguir mayúsculas (409 API_KEY_NAME_TAKEN). */
        post: operations["createApiKey"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api-keys/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /** Revoca la API key de inmediato y sin vuelta atrás. Revocar una ya revocada responde 204 sin cambiar nada. Requiere OWNER o ADMIN. */
        delete: operations["revokeApiKey"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/plans": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Planes que se ofrecen, en el orden de la portada. Sin credenciales. */
        get: operations["listOfferedPlans"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/admin/plans": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Todos los planes, también los que ya no se ofrecen, con las cuentas que tienen cada uno. Solo platformAdmin. */
        get: operations["listPlans"];
        put?: never;
        /** Crea un plan; su code lo genera la API y no cambia. Un nombre ya usado, sin distinguir mayúsculas, responde 409 PLAN_NAME_TAKEN. Solo platformAdmin. */
        post: operations["createPlan"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/admin/plans/{code}": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                code: string;
            };
            cookie?: never;
        };
        get?: never;
        /** Cambia un plan. El cupo nuevo vale desde ese momento para todas las cuentas que lo tienen. Un plan no se borra: con offered en false sale de la portada y no se asigna a otras cuentas, y quien ya lo tiene lo conserva. FREE, el de las cuentas nuevas, siempre se ofrece y no lleva precio (422 FREE_PLAN_FIXED). Un nombre ya usado responde 409 PLAN_NAME_TAKEN. Solo platformAdmin. */
        put: operations["updatePlan"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/admin/subscriptions": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Suscripciones de todas las empresas que tienen cuenta, por nombre de la empresa, paginadas; q busca por nombre de la empresa, comienzo del RUC o correo de la cuenta; status filtra por el estado de la cuenta y payment por cómo va su pago. Solo platformAdmin. */
        get: operations["listSubscriptions"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/admin/subscriptions/{tenantId}": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenantId: string;
            };
            cookie?: never;
        };
        /** La suscripción de una empresa; 404 si no existe o no tiene cuenta. Solo platformAdmin. */
        get: operations["getSubscription"];
        /** Cambia el plan, el estado y la vigencia de la cuenta que paga la empresa (valen para todas sus empresas) y los submódulos de la empresa, con su evento de auditoría en la empresa. Desde ese momento una cuenta suspendida, cancelada o vencida no emite (403 SUBSCRIPTION_INACTIVE), ni una empresa un tipo de comprobante cuyo submódulo no tiene (403 MODULE_NOT_ENABLED). Los submódulos repetidos cuentan una vez. Pasar la cuenta a un plan que no existe o que ya no se ofrece responde 422 PLAN_NOT_AVAILABLE; conservar el que ya tiene, no. Solo platformAdmin. */
        put: operations["updateSubscription"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/admin/subscriptions/{tenantId}/payments": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenantId: string;
            };
            cookie?: never;
        };
        /** Pagos de la cuenta que paga la empresa, del último al primero, paginados, también los anulados; 404 si la empresa no existe o no tiene cuenta. Solo platformAdmin. */
        get: operations["listSubscriptionPayments"];
        put?: never;
        /** Registra un pago recibido, con su evento de auditoría, y deja la cuenta ACTIVE con el plan pagado y vigente hasta el último día que cubre, aunque estuviera suspendida o cancelada. Cubre un mes o un año desde el día siguiente a la vigencia, si la cuenta estaba vigente el día del pago; si no, desde ese día. Un plan sin precio para ese periodo responde 422 PLAN_PERIOD_NOT_AVAILABLE; uno que no existe o que ya no se ofrece y la cuenta no tiene, 422 PLAN_NOT_AVAILABLE. Solo platformAdmin. */
        post: operations["registerSubscriptionPayment"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/admin/subscriptions/{tenantId}/payments/{paymentId}/void": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenantId: string;
                paymentId: string;
            };
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Anula el último pago en pie de la cuenta y la devuelve al plan, el estado y la vigencia que tenía antes, con su evento de auditoría. Si alguien cambió la suscripción después del pago, no la toca (subscriptionRestored false). Uno anterior responde 409 PAYMENT_NOT_LAST; uno ya anulado, 409 PAYMENT_ALREADY_VOIDED. El pago anulado sigue en la lista. Solo platformAdmin. */
        post: operations["voidSubscriptionPayment"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/internal/tick": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Un tick del procesamiento sin worker continuo: encola lo vencido, despacha el outbox y ejecuta las tareas periódicas que toquen. Solo existe con EINVOICE_TICK_SECRET (si no, 404). Lo llama pg_cron cada minuto con Authorization: Bearer <secreto>; no usa token de usuario ni API key. Cada cliente tiene 10 fallos por minuto (después, 429 también con el secreto correcto) y las llamadas válidas tienen un tope de 30 por minuto. */
        post: operations["runTick"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
}
export type webhooks = Record<string, never>;
export interface components {
    schemas: {
        TickSummary: {
            /** @description Eventos del outbox procesados con éxito: no cuenta los que fallaron ni los que no dio tiempo a empezar, y varios del mismo agregado cuentan como uno. */
            dispatched: number;
            /** @description Tareas periódicas que se ejecutaron. */
            tasks: string[];
            /** @description Duración del tick en milisegundos. */
            elapsedMs: number;
        };
        Credentials: {
            /** Format: email */
            email: string;
            password: string;
        };
        Tokens: {
            /** @description Token de acceso; se envía en la cabecera Authorization: Bearer. */
            accessToken: string;
            /** @description Segundos de vigencia del token de acceso. */
            expiresIn: number;
            /** @description Token de renovación; cambia en cada uso. */
            refreshToken: string;
            /**
             * Format: date-time
             * @description Fin de la sesión; después hay que volver a ingresar.
             */
            refreshExpiresAt: string;
        };
        RefreshRequest: {
            refreshToken: string;
        };
        LinkToken: {
            token: string;
        };
        Me: {
            /** Format: uuid */
            id: string;
            email: string;
            emailVerified: boolean;
            /** @description La cuenta administra la plataforma (suscripciones y submódulos de las empresas). */
            platformAdmin: boolean;
        };
        /**
         * @description Submódulos de comprobantes que se asignan a una empresa: factura (01), nota de débito (05), nota de crédito (04), guía de remisión (06), liquidación de compra (03) y comprobante de retención (07). Una empresa nueva tiene INVOICE, CREDIT_NOTE y DEBIT_NOTE.
         * @enum {string}
         */
        Submodule: "INVOICE" | "DEBIT_NOTE" | "CREDIT_NOTE" | "DELIVERY_GUIDE" | "PURCHASE_SETTLEMENT" | "WITHHOLDING";
        /** @description Código del plan de la cuenta. No es una lista cerrada: la administración crea planes (GET /admin/plans). El plan fija cuántos comprobantes autorizados en producción entran al mes, sumando todas las empresas de la cuenta (documentsQuota). Al llegar al cupo, emitir en producción responde 403 DOCUMENT_QUOTA_REACHED hasta el mes siguiente o hasta subir de plan; los que siguen en trámite apartan su lugar. El ambiente de pruebas no cuenta. FREE es el de una cuenta nueva. */
        SubscriptionPlan: string;
        /** @description Precio en dólares, sin IVA, como cadena decimal con hasta 8 enteros y 2 decimales. */
        PlanPrice: string;
        PublicPlan: {
            code: components["schemas"]["SubscriptionPlan"];
            name: string;
            description: string;
            monthlyPrice: components["schemas"]["PlanPrice"];
            /** @description Precio del año completo; null si solo se paga por mes. */
            yearlyPrice: components["schemas"]["PlanPrice"] | null;
            /** @description Comprobantes autorizados en producción al mes; null sin límite. */
            documentsQuota: number | null;
            /** @description Si la portada lo recomienda. */
            featured: boolean;
        };
        Plan: {
            code: components["schemas"]["SubscriptionPlan"];
            name: string;
            description: string;
            monthlyPrice: components["schemas"]["PlanPrice"];
            /** @description Precio del año completo; null si solo se paga por mes. */
            yearlyPrice: components["schemas"]["PlanPrice"] | null;
            /** @description Comprobantes autorizados en producción al mes; null sin límite. */
            documentsQuota: number | null;
            /** @description Si la portada lo recomienda. */
            featured: boolean;
            /** @description Si sale en la portada y se puede asignar a una cuenta. */
            offered: boolean;
            /** @description Orden en la portada */
            position: number;
            /** @description Cuentas que lo tienen ahora. */
            accounts: number;
            /** Format: date-time */
            updatedAt: string;
        };
        PlanInput: {
            name: string;
            /** @default  */
            description: string;
            monthlyPrice: components["schemas"]["PlanPrice"];
            /** @description Precio del año completo; null u omitido si solo se paga por mes. */
            yearlyPrice?: components["schemas"]["PlanPrice"] | null;
            /** @description Cupo del mes; null sin límite. Hay que enviarlo. */
            documentsQuota: number | null;
            offered: boolean;
            featured: boolean;
            position: number;
        };
        /**
         * @description Estado de la cuenta. TRIAL y ACTIVE emiten hasta su validUntil; SUSPENDED y CANCELLED no. Una cuenta nueva queda ACTIVE, sin vencimiento.
         * @enum {string}
         */
        SubscriptionStatus: "TRIAL" | "ACTIVE" | "SUSPENDED" | "CANCELLED";
        /**
         * @description Cómo va el pago de la cuenta: FREE, el plan no cuesta; NO_DATE, plan de pago sin vencimiento; CURRENT, vence en más de 7 días; DUE_SOON, vence en 7 días o menos; OVERDUE, ya venció.
         * @enum {string}
         */
        PaymentStatus: "FREE" | "NO_DATE" | "CURRENT" | "DUE_SOON" | "OVERDUE";
        /** @enum {string} */
        PaymentPeriod: "MONTHLY" | "YEARLY";
        /** @enum {string} */
        SubscriptionPaymentMethod: "TRANSFER" | "DEPOSIT" | "CASH" | "CARD" | "OTHER";
        SubscriptionPayment: {
            /** Format: uuid */
            id: string;
            plan: components["schemas"]["SubscriptionPlan"];
            /** @description Nombre actual del plan. */
            planName: string;
            period: components["schemas"]["PaymentPeriod"];
            /** @description Lo recibido, en dólares con 2 decimales. */
            amount: string;
            /** Format: date */
            paidOn: string;
            method: components["schemas"]["SubscriptionPaymentMethod"];
            reference: string | null;
            note: string | null;
            /** Format: date */
            coversFrom: string;
            /**
             * Format: date
             * @description Último día que cubre.
             */
            coversTo: string;
            /** Format: date-time */
            registeredAt: string;
            /** @description Correo de quien lo registró. */
            registeredBy: string;
            /**
             * Format: date-time
             * @description Null si sigue en pie.
             */
            voidedAt: string | null;
            /** @description Correo de quien lo anuló. */
            voidedBy: string | null;
            voidReason: string | null;
            /** @description Si se puede anular; solo el último que sigue en pie. */
            voidable: boolean;
        };
        RegisterPaymentRequest: {
            plan: components["schemas"]["SubscriptionPlan"];
            period: components["schemas"]["PaymentPeriod"];
            /** @description Lo recibido, mayor que cero. */
            amount: string;
            /**
             * Format: date
             * @description Día del pago (Ecuador); no puede ser futuro.
             */
            paidOn: string;
            method: components["schemas"]["SubscriptionPaymentMethod"];
            reference?: string | null;
            note?: string | null;
        };
        VoidPaymentRequest: {
            reason: string;
        };
        VoidedPayment: {
            payment: components["schemas"]["SubscriptionPayment"];
            /** @description Si la cuenta volvió a como estaba antes del pago; false si alguien cambió su suscripción después. */
            subscriptionRestored: boolean;
        };
        Subscription: {
            /** Format: uuid */
            tenantId: string;
            tenantName: string;
            /** @description RUC del primer emisor de la empresa */
            ruc: string | null;
            /** @description Correo de la cuenta que paga la empresa (quien la creó). */
            accountEmail: string;
            plan: components["schemas"]["SubscriptionPlan"];
            /** @description Nombre del plan */
            planName: string;
            status: components["schemas"]["SubscriptionStatus"];
            /**
             * Format: date
             * @description Último día (fecha de Ecuador) en que la cuenta puede emitir; null sin vencimiento.
             */
            validUntil: string | null;
            modules: components["schemas"]["Submodule"][];
            /** @description Comprobantes de producción de todas las empresas de la cuenta autorizados desde el primero del mes (Ecuador). */
            documentsUsed: number;
            /** @description Cupo del plan para el mes; null sin límite. */
            documentsQuota: number | null;
            /** @description Autorizados en el ambiente de pruebas en el mismo periodo. Informativo; no cuentan para el cupo. */
            testDocuments: number;
            /** @description Empresas de la cuenta. Puede pasar del límite si las creó cuando el plan admitía varias. */
            companiesUsed: number;
            /** @description Empresas que puede crear la cuenta; una */
            companiesLimit: number;
            paymentStatus: components["schemas"]["PaymentStatus"];
            /** @description El último pago sin anular de la cuenta. */
            lastPayment: {
                /** Format: date */
                paidOn: string;
                amount: string;
            } | null;
            /** Format: date-time */
            updatedAt: string;
        };
        TenantSubscription: {
            plan: components["schemas"]["SubscriptionPlan"];
            /** @description Nombre del plan */
            planName: string;
            status: components["schemas"]["SubscriptionStatus"];
            /**
             * Format: date
             * @description Último día (fecha de Ecuador) en que la cuenta puede emitir; null sin vencimiento.
             */
            validUntil: string | null;
            /** @description Si hoy puede emitir; en prueba o activa */
            active: boolean;
            modules: components["schemas"]["Submodule"][];
            /** @description Comprobantes de producción de todas las empresas de la cuenta autorizados desde el primero del mes (Ecuador). */
            documentsUsed: number;
            /** @description Cupo del plan para el mes; null sin límite. */
            documentsQuota: number | null;
            /** @description Autorizados en el ambiente de pruebas en el mismo periodo. Informativo; no cuentan para el cupo. */
            testDocuments: number;
            /** @description Empresas de la cuenta. Puede pasar del límite si las creó cuando el plan admitía varias. */
            companiesUsed: number;
            /** @description Empresas que puede crear la cuenta; una */
            companiesLimit: number;
        };
        UpdateSubscriptionRequest: {
            plan: components["schemas"]["SubscriptionPlan"];
            status: components["schemas"]["SubscriptionStatus"];
            /** Format: date */
            validUntil?: string | null;
            modules: components["schemas"]["Submodule"][];
        };
        Problem: {
            type?: string;
            title?: string;
            status: number;
            detail?: string;
            instance?: string;
            /** @enum {string} */
            errorCode: "UNAUTHENTICATED" | "CREDENTIALS_AMBIGUOUS" | "API_KEY_NOT_ALLOWED" | "API_KEY_LIMIT" | "API_KEY_NAME_TAKEN" | "API_KEY_NOT_FOUND" | "FORBIDDEN" | "TENANT_REQUIRED" | "TENANT_HEADER_INVALID" | "TENANT_FORBIDDEN" | "ROLE_FORBIDDEN" | "SUBSCRIPTION_INACTIVE" | "MODULE_NOT_ENABLED" | "DOCUMENT_QUOTA_REACHED" | "COMPANY_LIMIT_REACHED" | "PLAN_NAME_TAKEN" | "PLAN_NOT_AVAILABLE" | "FREE_PLAN_FIXED" | "PLAN_PERIOD_NOT_AVAILABLE" | "PAYMENT_NOT_LAST" | "PAYMENT_ALREADY_VOIDED" | "NOT_FOUND" | "VALIDATION_FAILED" | "MALFORMED_REQUEST" | "METHOD_NOT_ALLOWED" | "UNSUPPORTED_MEDIA_TYPE" | "REQUEST_REJECTED" | "RUC_ALREADY_REGISTERED" | "ESTABLISHMENT_CODE_TAKEN" | "EMISSION_POINT_CODE_TAKEN" | "IDENTIFICATION_TYPE_UNKNOWN" | "IDENTIFICATION_INVALID" | "CUSTOMER_ALREADY_EXISTS" | "TAX_RATE_UNKNOWN" | "PRODUCT_SKU_TAKEN" | "CATALOG_IMPORT_FILE_INVALID" | "CATALOG_IMPORT_HAS_ERRORS" | "CATALOG_IMPORT_NO_CHANGES" | "CATALOG_IMPORT_STALE" | "SEQUENCE_ALREADY_USED" | "IDEMPOTENCY_KEY_REQUIRED" | "IDEMPOTENCY_KEY_INVALID" | "IDEMPOTENCY_KEY_REUSED" | "UNSUPPORTED_CURRENCY" | "INVALID_ISSUE_DATE" | "EMISSION_POINT_DISABLED" | "INVALID_LINE" | "AMOUNT_TOO_LARGE" | "INVALID_PAYMENT" | "CERTIFICATE_UNREADABLE" | "CERTIFICATE_NO_PRIVATE_KEY" | "CERTIFICATE_AMBIGUOUS" | "CERTIFICATE_EXPIRED" | "CERTIFICATE_NOT_YET_VALID" | "CERTIFICATE_KEY_UNSUPPORTED" | "CERTIFICATE_KEY_MISMATCH" | "DOCUMENT_NOT_RETRYABLE" | "DOCUMENT_NOT_AUTHORIZED" | "DELIVERY_DISABLED" | "DELIVERY_LIMIT_REACHED" | "DELIVERY_RECIPIENT_MISSING" | "RIMPE_REGIME_UNSUPPORTED" | "PRODUCTION_NOT_ENABLED" | "RATE_LIMITED" | "REPLACED_DOCUMENT_NOT_REJECTED" | "WEBHOOKS_DISABLED" | "WEBHOOK_URL_NOT_ALLOWED" | "WEBHOOK_LIMIT_REACHED" | "WEBHOOK_DELIVERY_NOT_RETRYABLE" | "WEBHOOK_SUBSCRIPTION_DISABLED" | "REPLACED_DOCUMENT_OTHER_ISSUER" | "DOCUMENT_ALREADY_REPLACED" | "INVALID_CREDENTIALS" | "ACCOUNT_LOCKED" | "INVALID_REFRESH_TOKEN" | "INVALID_LINK" | "WEAK_PASSWORD" | "INVALID_CURRENT_PASSWORD" | "PRODUCTION_REQUIREMENTS_NOT_MET" | "PAYMENT_METHOD_UNKNOWN" | "PAYMENTS_MISMATCH" | "INVALID_PAYMENT_TERM" | "FINAL_CONSUMER_LIMIT_EXCEEDED" | "SEQUENCE_EXHAUSTED" | "INTERNAL_ERROR";
            correlationId: string;
            /** @description Con VALIDATION_FAILED, WEAK_PASSWORD e INVALID_CURRENT_PASSWORD. */
            errors?: {
                field?: string;
                message?: string;
            }[];
        };
        CodeName: {
            code: string;
            name: string;
        };
        PaymentMethod: {
            code: string;
            name: string;
            /** Format: date */
            validFrom: string;
            /** Format: date */
            validTo?: string | null;
        };
        /** @description Importe o cantidad como cadena decimal, para no perder precisión. */
        Decimal: string;
        /** @description Importe como cadena decimal, con hasta 12 enteros y 2 decimales. */
        Amount: string;
        /** @description Importe como cadena decimal; nulo en los comprobantes que no llevan totales (guía de remisión). */
        NullableDecimal: string | null;
        /**
         * @description Código del SRI. 01 factura, 03 liquidación de compra, 04 nota de crédito, 05 nota de débito, 06 guía de remisión, 07 retención.
         * @enum {string}
         */
        DocumentTypeCode: "01" | "03" | "04" | "05" | "06" | "07";
        TaxRate: {
            /** @description Impuesto: 2 es IVA. */
            taxCode: string;
            rateCode: string;
            description: string;
            rate: components["schemas"]["Decimal"];
        };
        CreateCustomerRequest: {
            /** @description Código de la tabla 6 de la ficha: 04, 05, 06, 07 u 08. */
            idType: string;
            idNumber: string;
            name: string;
            /** Format: email */
            email?: string | null;
            address?: string | null;
            phone?: string | null;
        };
        Customer: {
            /** Format: uuid */
            id: string;
            idType: string;
            idNumber: string;
            name: string;
            email?: string | null;
            address?: string | null;
            phone?: string | null;
        };
        CreateProductRequest: {
            sku: string;
            name: string;
            /** @description Hasta 12 enteros y 6 decimales. */
            unitPrice: components["schemas"]["Decimal"];
            /** @description Código de tarifa de IVA del catálogo (ficha, tabla 17). */
            ivaRateCode: string;
        };
        Product: {
            /** Format: uuid */
            id: string;
            sku: string;
            name: string;
            unitPrice: components["schemas"]["Decimal"];
            ivaRateCode: string;
        };
        /** @enum {string} */
        CatalogImportKindPath: "customers" | "products";
        CatalogImportFile: {
            /** @description Nombre del archivo */
            fileName: string;
            /** @description El .xlsx en Base64, de hasta 700 KB sin codificar. No se conserva. */
            content: string;
        };
        ConfirmCatalogImport: {
            fileName: string;
            /** @description El mismo archivo que se revisó. */
            content: string;
            /** @description El que devolvió la revisión. */
            review: string;
        };
        CatalogImportRowError: {
            /** @description Fila de Excel. */
            row: number;
            /** @description Encabezado de la columna. */
            column: string;
            /** @description Qué corregir, en español. Nunca repite el valor de la celda. */
            message: string;
        };
        CatalogImportPreview: {
            /** @description Filas con datos. */
            rowCount: number;
            created: number;
            updated: number;
            unchanged: number;
            /** @description Errores en total. Si hay alguno, created, updated y unchanged son 0. */
            errorCount: number;
            errors: components["schemas"]["CatalogImportRowError"][];
            /** @description Identifica lo revisado; hace falta para confirmar. Nulo si hay errores. */
            review: string | null;
        };
        CatalogImport: {
            /** Format: uuid */
            id: string;
            /** @enum {string} */
            kind: "CUSTOMERS" | "PRODUCTS";
            fileName: string;
            /** @description Correo de quien hizo la carga. */
            createdBy: string | null;
            /** Format: date-time */
            createdAt: string;
            rowCount: number;
            created: number;
            updated: number;
            unchanged: number;
        };
        SetSequenceRequest: {
            /** @enum {string} */
            environment: "1" | "2";
            /** @enum {string} */
            documentType: "01";
            nextValue: number;
        };
        Sequence: {
            /** Format: uuid */
            emissionPointId: string;
            environment: string;
            documentType: string;
            nextValue: number;
        };
        IssueInvoiceRequest: {
            /** Format: uuid */
            taxpayerId: string;
            /** @description Tres dígitos. */
            establishmentCode: string;
            /** @description Tres dígitos. */
            emissionPointCode: string;
            /** Format: uuid */
            customerId: string;
            /**
             * Format: date
             * @description Por defecto hoy en Ecuador. No puede ser futura ni anterior al último comprobante del punto.
             */
            issueDate?: string | null;
            /** @description Solo USD, que es el valor por defecto. */
            currency?: string | null;
            lines: {
                /** Format: uuid */
                productId: string;
                quantity: components["schemas"]["Decimal"];
                /** @description Por defecto, el precio del producto. Hasta 6 decimales. */
                unitPrice?: string | null;
                /** @description Por defecto 0.00. Hasta 2 decimales. */
                discount?: string | null;
            }[];
            /** @description Su suma debe ser igual al total que calcula el servidor. */
            payments: {
                /** @description Forma de pago del catálogo (ficha, tabla 24). */
                methodCode: string;
                amount: components["schemas"]["Decimal"];
                /** @description Plazo de pago (plazo del XML), hasta 2 decimales. Va con timeUnit. */
                term?: string | null;
                /** @description Unidad del plazo (unidadTiempo del XML), por ejemplo dias o meses. Va con term. */
                timeUnit?: string | null;
            }[];
            /**
             * Format: uuid
             * @description Comprobante de la misma empresa y del mismo emisor, en estado RETURNED, NOT_AUTHORIZED o XSD_INVALID, al que esta factura reemplaza. La nueva lleva su propio secuencial y su propia clave; el reemplazado no cambia. 409 REPLACED_DOCUMENT_OTHER_TYPE si es de otro tipo, 409 REPLACED_DOCUMENT_NOT_REJECTED si está en otro estado, 409 REPLACED_DOCUMENT_OTHER_ISSUER si es de otro emisor y 409 DOCUMENT_ALREADY_REPLACED si ya tiene reemplazo.
             */
            replacesDocumentId?: string | null;
        };
        /** @description Lleva invoiceId (factura autorizada de la plataforma, del mismo emisor; el comprador es el de la factura y no se envía customerId) o modifiedDocument con customerId (factura escrita a mano y su comprador del catálogo); nunca las dos cosas ni ninguna: 400 MODIFIED_DOCUMENT_REQUIRED. */
        IssueCreditNoteRequest: {
            /** Format: uuid */
            taxpayerId: string;
            /** @description Tres dígitos. */
            establishmentCode: string;
            /** @description Tres dígitos. */
            emissionPointCode: string;
            /**
             * Format: date
             * @description Por defecto hoy en Ecuador. No puede ser futura, ni anterior al último comprobante del punto, ni anterior a la fecha de la factura que se modifica.
             */
            issueDate?: string | null;
            /** @description Razón de la modificación, sin saltos de línea ni otros caracteres de control. */
            reason: string;
            /**
             * Format: uuid
             * @description Factura de la plataforma que se modifica. Se toman de ella su número, su fecha, su comprador y sus líneas. La suma de las notas de crédito vigentes de la factura (todas menos las RETURNED, NOT_AUTHORIZED y XSD_INVALID) más esta no puede superar su total.
             */
            invoiceId?: string | null;
            /** @description Factura escrita a mano que se modifica. */
            modifiedDocument?: {
                /**
                 * @description Siempre 01: factura.
                 * @enum {string}
                 */
                code: "01";
                /** @description establecimiento-punto-secuencial, por ejemplo 001-002-000000123. */
                number: string;
                /**
                 * Format: date
                 * @description No puede ser posterior a la de la nota.
                 */
                issueDate: string;
            } | null;
            /**
             * Format: uuid
             * @description Comprador del catálogo; solo con modifiedDocument.
             */
            customerId?: string | null;
            /** @description Con invoiceId, cada línea lleva invoiceLineNo (sin repetirlo) y no productId: código, descripción, producto y tarifa de IVA se copian de la línea de la factura; la cantidad y el precio unitario no pueden superar los originales, ni el descuento bajar del original prorrateado por la cantidad (422 CREDIT_LINE_EXCEEDS_INVOICE). Con modifiedDocument, cada línea lleva productId y no invoiceLineNo, como en la factura. */
            lines: {
                /** @description Número de la línea de la factura, desde 1. */
                invoiceLineNo?: number | null;
                /** Format: uuid */
                productId?: string | null;
                quantity: components["schemas"]["Decimal"];
                /** @description Por defecto, el de la línea de la factura (o el precio del producto, a mano). Hasta 6 decimales. */
                unitPrice?: string | null;
                /** @description Por defecto, el de la línea de la factura en proporción a la cantidad (descuento original × cantidad / cantidad original, a dos decimales), o 0.00 a mano. Con invoiceId, ese prorrateo es también el mínimo: un descuento menor da 422 CREDIT_LINE_EXCEEDS_INVOICE. Hasta 12 enteros y 2 decimales. */
                discount?: string | null;
            }[];
        };
        /** @description Lleva invoiceId (factura autorizada de la plataforma, del mismo emisor; el comprador es el de la factura y no se envía customerId) o modifiedDocument con customerId (factura escrita a mano y su comprador del catálogo); nunca las dos cosas ni ninguna: 400 MODIFIED_DOCUMENT_REQUIRED. */
        IssueDebitNoteRequest: {
            /** Format: uuid */
            taxpayerId: string;
            /** @description Tres dígitos. */
            establishmentCode: string;
            /** @description Tres dígitos. */
            emissionPointCode: string;
            /**
             * Format: date
             * @description Por defecto hoy en Ecuador. No puede ser futura, ni anterior al último comprobante del punto, ni anterior a la fecha de la factura que se modifica.
             */
            issueDate?: string | null;
            /**
             * Format: uuid
             * @description Factura de la plataforma que se modifica. Se toman de ella su número, su fecha y su comprador.
             */
            invoiceId?: string | null;
            /** @description Factura escrita a mano que se modifica. */
            modifiedDocument?: {
                /**
                 * @description Siempre 01: factura.
                 * @enum {string}
                 */
                code: "01";
                /** @description establecimiento-punto-secuencial, por ejemplo 001-002-000000123. */
                number: string;
                /**
                 * Format: date
                 * @description No puede ser posterior a la de la nota.
                 */
                issueDate: string;
            } | null;
            /**
             * Format: uuid
             * @description Comprador del catálogo; solo con modifiedDocument.
             */
            customerId?: string | null;
            /** @description Motivos de la nota. El IVA se calcula con la tarifa de cada motivo y se agrupa por tarifa, con el redondeo de la factura. */
            reasons: {
                /** @description Razón del cobro, sin saltos de línea ni otros caracteres de control. */
                reason: string;
                value: components["schemas"]["Amount"];
                /** @description Código de la tarifa de IVA del catálogo (tabla 17), por ejemplo 4 para el 15 %. */
                ivaRateCode: string;
            }[];
            /** @description Exactamente un pago, igual al total que calcula el servidor. */
            payments: {
                /** @description Forma de pago del catálogo (ficha, tabla 24). */
                methodCode: string;
                amount: components["schemas"]["Amount"];
                /** @description Plazo de pago (plazo del XML), hasta 2 decimales. Va con timeUnit. */
                term?: string | null;
                /** @description Unidad del plazo (unidadTiempo del XML), por ejemplo dias o meses. Va con term. */
                timeUnit?: string | null;
            }[];
        };
        IssuedDocument: {
            /** Format: uuid */
            id: string;
            /** @description Estado actual del documento. RESERVED al emitir; en un reintento puede haber avanzado. */
            state: string;
            statusUrl: string;
        };
        DocumentSummary: {
            /** Format: uuid */
            id: string;
            documentType: components["schemas"]["DocumentTypeCode"];
            state: components["schemas"]["DocumentState"];
            /** @description establecimiento-punto-secuencial, por ejemplo 001-002-000000123. */
            number: string;
            /** Format: date */
            issueDate: string;
            customerName: string;
            total: components["schemas"]["NullableDecimal"];
        };
        /**
         * @description Estado interno del comprobante. RESERVED (secuencial y clave asignados), GENERATED (XML válido), SIGNED (firmado; aquí espera si la transmisión del ambiente no está habilitada), SENDING (envío en curso o de resultado incierto), RECEIVED (el SRI lo recibió; pendiente de autorización), AUTHORIZED. Estados de fallo: XSD_INVALID, SIGNATURE_FAILED, RETURNED (la recepción lo devolvió) y NOT_AUTHORIZED.
         * @enum {string}
         */
        DocumentState: "RESERVED" | "GENERATED" | "SIGNED" | "SENDING" | "RECEIVED" | "AUTHORIZED" | "XSD_INVALID" | "SIGNATURE_FAILED" | "RETURNED" | "NOT_AUTHORIZED";
        DocumentRetryAccepted: {
            /** Format: uuid */
            id: string;
            state: components["schemas"]["DocumentState"];
        };
        DeliveryRequest: {
            /**
             * Format: email
             * @description Dirección a la que enviar; si falta, la del cliente que consta en el comprobante.
             */
            email?: string | null;
        };
        Delivery: {
            /** Format: uuid */
            id: string;
            /** @enum {string} */
            channel: "EMAIL";
            recipient: string;
            /**
             * @description PENDING (por enviar o esperando un reintento), SENDING (envío en curso), SENT (el servidor de correo lo aceptó; no implica que el receptor lo haya leído ni que no rebote después) o FAILED (rechazo definitivo o reintentos agotados). No afecta al estado fiscal del comprobante.
             * @enum {string}
             */
            status: "PENDING" | "SENDING" | "SENT" | "FAILED";
            attemptCount: number;
            /** @description Motivo del último fallo, si lo hubo. */
            lastError?: string | null;
            /** Format: date-time */
            createdAt: string;
            /** Format: date-time */
            sentAt?: string | null;
            /** @description true si es la entrega que se crea sola al autorizarse el comprobante; false si la pidió un usuario. */
            automatic: boolean;
        };
        /** @description Error o advertencia que devolvió el SRI, tal como llegó. */
        SriMessage: {
            /** @description Código del catálogo de la ficha técnica. */
            identifier?: string | null;
            message?: string | null;
            additionalInfo?: string | null;
            /** @description ERROR */
            type?: string | null;
        };
        SriAttempt: {
            /** Format: uuid */
            id: string;
            /** @enum {string} */
            operation: "RECEPTION" | "AUTHORIZATION";
            /** @description Cómo se interpretó el intento; nulo mientras está en curso. Recepción: RECEIVED, ALREADY_REGISTERED (el SRI ya tenía la clave), RETURNED, UNCERTAIN (sin respuesta válida) o ABANDONED. Autorización: AUTHORIZED, NOT_AUTHORIZED, PROCESSING, NOT_FOUND, MISMATCH (la respuesta era de otra clave o de otro ambiente) o UNCERTAIN. */
            outcome?: string | null;
            /** @description Estado literal devuelto por el SRI. */
            sriStatus?: string | null;
            httpStatus?: number | null;
            /** Format: date-time */
            startedAt: string;
            /** Format: date-time */
            completedAt?: string | null;
            messages: components["schemas"]["SriMessage"][];
        };
        Document: {
            /** Format: uuid */
            id: string;
            documentType: components["schemas"]["DocumentTypeCode"];
            state: components["schemas"]["DocumentState"];
            /** @enum {string} */
            environment: "1" | "2";
            /** Format: uuid */
            taxpayerId: string;
            number: string;
            /** @description Nueve dígitos. */
            sequence: string;
            /** @description Número de autorización del SRI; nulo hasta que el comprobante está AUTHORIZED. */
            authorizationNumber?: string | null;
            /**
             * Format: date-time
             * @description Fecha y hora de autorización que devolvió el SRI, en UTC.
             */
            authorizedAt?: string | null;
            /**
             * Format: uuid
             * @description Cliente del catálogo al que se emitió.
             */
            customerId?: string;
            /**
             * Format: uuid
             * @description Comprobante rechazado al que este reemplaza.
             */
            replacesDocumentId?: string | null;
            /**
             * Format: uuid
             * @description Comprobante que reemplazó a este, si fue rechazado y se emitió de nuevo.
             */
            replacedByDocumentId?: string | null;
            /** @description Clave de acceso de 49 dígitos. */
            accessKey: string;
            /** Format: date */
            issueDate: string;
            currency: string;
            customer: {
                idType: string;
                idNumber: string;
                name: string;
            };
            subtotal: components["schemas"]["NullableDecimal"];
            totalDiscount: components["schemas"]["NullableDecimal"];
            taxes: {
                taxCode: string;
                rateCode: string;
                rate: components["schemas"]["Decimal"];
                base: components["schemas"]["Decimal"];
                amount: components["schemas"]["Decimal"];
            }[];
            totalTax: components["schemas"]["NullableDecimal"];
            total: components["schemas"]["NullableDecimal"];
            lines: {
                lineNo: number;
                /** @description Línea de la factura que corrige (solo en las líneas de una nota de crédito sobre una factura de la plataforma). */
                invoiceLineNo?: number | null;
                /**
                 * Format: uuid
                 * @description Producto del catálogo del que salió la línea.
                 */
                productId?: string | null;
                mainCode: string;
                description: string;
                quantity: components["schemas"]["Decimal"];
                unitPrice: components["schemas"]["Decimal"];
                discount: components["schemas"]["Decimal"];
                subtotal: components["schemas"]["Decimal"];
                taxCode: string;
                taxRateCode: string;
                taxRate: components["schemas"]["Decimal"];
                taxAmount: components["schemas"]["Decimal"];
            }[];
            payments: {
                methodCode: string;
                amount: components["schemas"]["Decimal"];
                /** @description Plazo de pago; nulo si no lo tiene. */
                term?: string | null;
                /** @description Unidad del plazo; nula si no lo tiene. */
                timeUnit?: string | null;
            }[];
            /** @description Factura que modifica la nota; nulo en los demás comprobantes. */
            modifiedDocument?: {
                /**
                 * @description Siempre 01: factura.
                 * @enum {string}
                 */
                code: "01";
                /** @description Número de la factura, EEE-PPP-SSSSSSSSS. */
                number: string;
                /** Format: date */
                issueDate: string;
                /**
                 * Format: uuid
                 * @description Factura de la plataforma; nulo si se escribió a mano.
                 */
                documentId?: string | null;
            } | null;
            /** @description Razón de modificación; solo en la nota de crédito. */
            reason?: string | null;
            /** @description Motivos de la nota de débito, con su IVA; nulo en los demás comprobantes. */
            reasons?: {
                reason: string;
                value: components["schemas"]["Decimal"];
                taxRateCode: string;
                taxRate: components["schemas"]["Decimal"];
                taxAmount: components["schemas"]["Decimal"];
            }[] | null;
            /** @description Solo en facturas. Suma de las notas de crédito vigentes que la modifican (0.00 si no hay). */
            creditedTotal?: components["schemas"]["NullableDecimal"];
        };
        UploadCertificateRequest: {
            /** Format: uuid */
            taxpayerId: string;
            /**
             * Format: byte
             * @description Archivo PKCS#12 en Base64; hasta unos 64 KB de archivo.
             */
            p12: string;
            /** Format: password */
            password: string;
        };
        Certificate: {
            /** Format: uuid */
            id: string;
            /** Format: uuid */
            taxpayerId: string;
            subject: string;
            issuer: string;
            serialNumber: string;
            fingerprintSha256: string;
            /** Format: date-time */
            validFrom: string;
            /** Format: date-time */
            validTo: string;
            /** @enum {string} */
            status: "ACTIVE" | "REPLACED";
        };
        /** @enum {string} */
        Role: "OWNER" | "ADMIN" | "BILLER" | "AUDITOR";
        CreateTenantRequest: {
            name: string;
        };
        Tenant: {
            /** Format: uuid */
            id: string;
            name: string;
            /** @enum {string} */
            status: "ACTIVE" | "SUSPENDED";
            role: components["schemas"]["Role"];
        };
        /**
         * @description document.received: el SRI recibió el comprobante. document.authorized: lo autorizó. document.rejected: lo devolvió o no lo autorizó (el campo state del aviso dice cuál). document.delivered: salió un correo de entrega al cliente.
         * @enum {string}
         */
        WebhookEventType: "document.received" | "document.authorized" | "document.rejected" | "document.delivered";
        WebhookSubscriptionInput: {
            /** @description Dirección https de un servidor público. */
            url: string;
            eventTypes: components["schemas"]["WebhookEventType"][];
            description?: string | null;
        };
        WebhookSubscription: {
            /** Format: uuid */
            id: string;
            url: string;
            eventTypes: components["schemas"]["WebhookEventType"][];
            description?: string | null;
            /** @enum {string} */
            status: "ACTIVE" | "DISABLED";
            /**
             * @description MANUAL si la apagó la empresa; TOO_MANY_FAILURES si se apagó sola tras fallar muchas veces seguidas.
             * @enum {string|null}
             */
            disabledReason?: "MANUAL" | "TOO_MANY_FAILURES" | null;
            /** @description Intentos fallidos seguidos; un envío correcto lo pone a cero. */
            consecutiveFailures: number;
            /** Format: date-time */
            createdAt: string;
            /**
             * Format: date-time
             * @description Hasta cuándo sigue firmando el secreto anterior, si se rotó hace poco.
             */
            previousSecretExpiresAt?: string | null;
        };
        /**
         * @description Los eventos de las suscripciones, más webhook.test, el aviso de prueba.
         * @enum {string}
         */
        WebhookDeliveryEventType: "document.received" | "document.authorized" | "document.rejected" | "document.delivered" | "webhook.test";
        WebhookDelivery: {
            /** Format: uuid */
            id: string;
            /**
             * Format: uuid
             * @description El webhook-id con que viaja el aviso.
             */
            eventId: string;
            eventType: components["schemas"]["WebhookDeliveryEventType"];
            /**
             * Format: uuid
             * @description Nulo en un aviso de prueba.
             */
            documentId: string | null;
            /** @enum {string} */
            status: "PENDING" | "SENDING" | "SENT" | "FAILED";
            attemptCount: number;
            /** @description Código HTTP de la última respuesta del receptor */
            lastStatus?: number | null;
            lastError?: string | null;
            /** Format: date-time */
            occurredAt: string;
            /** Format: date-time */
            sentAt?: string | null;
            /** Format: date-time */
            nextAttemptAt?: string | null;
        };
        WebhookDeliveryPage: {
            items: components["schemas"]["WebhookDelivery"][];
            page: number;
            size: number;
            /** Format: int64 */
            total: number;
        };
        CreatedWebhookSubscription: {
            /** Format: uuid */
            id: string;
            url: string;
            eventTypes: components["schemas"]["WebhookEventType"][];
            description?: string | null;
            /** @enum {string} */
            status: "ACTIVE" | "DISABLED";
            /** Format: date-time */
            createdAt: string;
            /** @description Secreto de firma (whsec_...). No se vuelve a mostrar. */
            secret: string;
        };
        ApiKey: {
            /** Format: uuid */
            id: string;
            name: string;
            /** @description Los 12 caracteres que identifican la key: efk_<publicId>_... */
            publicId: string;
            /** @description Correo de quien la creó. */
            createdBy: string | null;
            /** Format: date-time */
            createdAt: string;
            /** Format: date-time */
            lastUsedAt: string | null;
            /** Format: date-time */
            revokedAt: string | null;
        };
        CreatedApiKey: {
            /** Format: uuid */
            id: string;
            name: string;
            publicId: string;
            /** @description Valor completo (efk_...). No se vuelve a mostrar. */
            key: string;
            /** Format: date-time */
            createdAt: string;
        };
        CreateApiKeyRequest: {
            /** @description Se recorta (también los espacios Unicode) y, ya recortado, debe tener entre 1 y 80 caracteres; sin caracteres de control. */
            name: string;
        };
        CreateTaxpayerRequest: {
            /** @description RUC del emisor, diez dígitos seguidos de 001 (lo exige el XSD del SRI). */
            ruc: string;
            legalName: string;
            tradeName?: string | null;
            headOfficeAddress: string;
            /** @description Teléfono que muestra el RIDE; opcional. */
            phone?: string | null;
            /**
             * @description Siempre 1 (pruebas): con 2 la petición se rechaza con 422 PRODUCTION_NOT_ENABLED. A producción se pasa con la activación.
             * @enum {string}
             */
            defaultEnvironment: "1" | "2";
            /** @description Obligado a llevar contabilidad. Por defecto false. */
            accountingRequired?: boolean;
            /** @description Código de contribuyente especial, de 3 a 13 caracteres alfanuméricos. */
            specialTaxpayerCode?: string | null;
            /** @description Número de la resolución de agente de retención, sin ceros a la izquierda (hasta 8 dígitos). */
            withholdingAgentCode?: string | null;
            /**
             * @description Régimen RIMPE del emisor. Por defecto NONE. NEGOCIO_POPULAR se rechaza por ahora con 422 RIMPE_REGIME_UNSUPPORTED: el XSD incorporado no admite su leyenda.
             * @enum {string}
             */
            rimpeRegime?: "NONE" | "EMPRENDEDOR" | "NEGOCIO_POPULAR";
        };
        UpdateTaxpayerRequest: {
            /** @description Teléfono nuevo; nulo o en blanco lo quita. */
            phone?: string | null;
        };
        Taxpayer: {
            /** Format: uuid */
            id: string;
            ruc: string;
            legalName: string;
            tradeName?: string | null;
            headOfficeAddress: string;
            /** @description Teléfono que muestra el RIDE. */
            phone?: string | null;
            /** @enum {string} */
            defaultEnvironment: "1" | "2";
            /**
             * Format: date-time
             * @description Cuándo se activó la emisión en producción; nulo mientras el emisor siga en pruebas.
             */
            productionEnabledAt?: string | null;
            /** @description Obligado a llevar contabilidad. Por defecto false. */
            accountingRequired?: boolean;
            /** @description Código de contribuyente especial, de 3 a 13 caracteres alfanuméricos. */
            specialTaxpayerCode?: string | null;
            /** @description Número de la resolución de agente de retención, sin ceros a la izquierda (hasta 8 dígitos). */
            withholdingAgentCode?: string | null;
            /**
             * @description Régimen RIMPE del emisor. Por defecto NONE. NEGOCIO_POPULAR se rechaza por ahora con 422 RIMPE_REGIME_UNSUPPORTED: el XSD incorporado no admite su leyenda.
             * @enum {string}
             */
            rimpeRegime?: "NONE" | "EMPRENDEDOR" | "NEGOCIO_POPULAR";
        };
        ProductionReadiness: {
            /**
             * Format: date-time
             * @description Hasta cuándo vale el certificado activo; nulo si no hay uno vigente.
             */
            certificateValidUntil?: string | null;
            /** @description Comprobantes del emisor que el SRI autorizó en el ambiente de pruebas. */
            authorizedTestDocuments: number;
            /** @description Si la plataforma transmite hoy al SRI de producción. Es decisión del proveedor, no un requisito del emisor: con false, los comprobantes de producción esperan firmados. */
            transmissionOpen: boolean;
            /**
             * Format: date-time
             * @description Cuándo se activó la producción; nulo si aún no.
             */
            activatedAt?: string | null;
            /** @description Requisitos que el sistema comprueba y aún no se cumplen. */
            missing: ("CERTIFICATE" | "TEST_AUTHORIZATION")[];
        };
        CreateEstablishmentRequest: {
            code: string;
            address: string;
        };
        Establishment: {
            /** Format: uuid */
            id: string;
            /** Format: uuid */
            taxpayerId: string;
            code: string;
            address: string;
        };
        CreateEmissionPointRequest: {
            /** Format: uuid */
            establishmentId: string;
            code: string;
        };
        EmissionPoint: {
            /** Format: uuid */
            id: string;
            /** Format: uuid */
            establishmentId: string;
            code: string;
            enabled: boolean;
        };
    };
    responses: {
        /** @description Error en formato RFC 9457. */
        Problem: {
            headers: {
                "X-Correlation-ID": components["headers"]["X-Correlation-ID"];
                [name: string]: unknown;
            };
            content: {
                "application/problem+json": components["schemas"]["Problem"];
            };
        };
        /** @description El usuario superó su cupo de peticiones por minuto (errorCode RATE_LIMITED). */
        RateLimited: {
            headers: {
                /** @description Segundos hasta que empiece la siguiente ventana. */
                "Retry-After"?: number;
                [name: string]: unknown;
            };
            content: {
                "application/problem+json": components["schemas"]["Problem"];
            };
        };
    };
    parameters: {
        /** @description Empresa activa. Opcional si el usuario pertenece a una sola; obligatoria si pertenece a varias (400 TENANT_REQUIRED). Una empresa ajena o inexistente responde 403 TENANT_FORBIDDEN. Con una API key es opcional y, si se envía, tiene que ser la empresa de la key (si no, 403 TENANT_FORBIDDEN). */
        TenantId: string;
    };
    requestBodies: never;
    headers: {
        /** @description Identificador de la petición. Se devuelve en toda respuesta; se respeta el enviado por el cliente si cumple [A-Za-z0-9._-]{1,64}. */
        "X-Correlation-ID": string;
    };
    pathItems: never;
}
export type $defs = Record<string, never>;
export interface operations {
    register: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["Credentials"];
            };
        };
        responses: {
            /** @description Recibido; el correo dice cómo seguir. */
            202: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            400: components["responses"]["Problem"];
            /** @description errorCode WEAK_PASSWORD (entre 12 y 128 caracteres, y no el propio correo). */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["Problem"];
                };
            };
            429: components["responses"]["RateLimited"];
        };
    };
    login: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["Credentials"];
            };
        };
        responses: {
            /** @description Sesión abierta. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Tokens"];
                };
            };
            400: components["responses"]["Problem"];
            /** @description errorCode INVALID_CREDENTIALS. Es igual si el correo no tiene cuenta o si la contraseña no es la suya. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["Problem"];
                };
            };
            /** @description errorCode ACCOUNT_LOCKED (demasiados fallos seguidos con ese correo) o RATE_LIMITED (demasiadas peticiones desde esa dirección IP). Retry-After dice cuántos segundos esperar. */
            429: {
                headers: {
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["Problem"];
                };
            };
        };
    };
    refreshSession: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["RefreshRequest"];
            };
        };
        responses: {
            /** @description Tokens nuevos de la misma sesión. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Tokens"];
                };
            };
            400: components["responses"]["Problem"];
            /** @description errorCode INVALID_REFRESH_TOKEN, la sesión caducó, se cerró o el token ya se usó. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["Problem"];
                };
            };
        };
    };
    logout: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["RefreshRequest"];
            };
        };
        responses: {
            /** @description Sesión cerrada. */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            400: components["responses"]["Problem"];
        };
    };
    verifyEmail: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["LinkToken"];
            };
        };
        responses: {
            /** @description Correo confirmado. */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description errorCode INVALID_LINK, el enlace no existe, ya se usó o caducó. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["Problem"];
                };
            };
        };
    };
    resendEmailVerification: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Recibido. */
            202: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            401: components["responses"]["Problem"];
            403: components["responses"]["Problem"];
        };
    };
    requestPasswordReset: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    /** Format: email */
                    email: string;
                };
            };
        };
        responses: {
            /** @description Recibido. */
            202: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            400: components["responses"]["Problem"];
            429: components["responses"]["RateLimited"];
        };
    };
    resetPassword: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    token: string;
                    newPassword: string;
                };
            };
        };
        responses: {
            /** @description Contraseña cambiada. */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description errorCode INVALID_LINK, el enlace no existe, ya se usó o caducó. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["Problem"];
                };
            };
            /** @description errorCode WEAK_PASSWORD (entre 12 y 128 caracteres, ni el propio correo ni la contraseña actual). El enlace sigue valiendo. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["Problem"];
                };
            };
            429: components["responses"]["RateLimited"];
        };
    };
    changePassword: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    currentPassword: string;
                    newPassword: string;
                };
            };
        };
        responses: {
            /** @description Contraseña cambiada. */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            400: components["responses"]["Problem"];
            401: components["responses"]["Problem"];
            403: components["responses"]["Problem"];
            /** @description errorCode INVALID_CURRENT_PASSWORD o WEAK_PASSWORD. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["Problem"];
                };
            };
        };
    };
    getMe: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Cuenta. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Me"];
                };
            };
            401: components["responses"]["Problem"];
            403: components["responses"]["Problem"];
        };
    };
    listTenants: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Lista de empresas del usuario. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Tenant"][];
                };
            };
            401: components["responses"]["Problem"];
            403: components["responses"]["Problem"];
        };
    };
    createTenant: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["CreateTenantRequest"];
            };
        };
        responses: {
            /** @description Empresa creada. */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Tenant"];
                };
            };
            400: components["responses"]["Problem"];
            401: components["responses"]["Problem"];
            403: components["responses"]["Problem"];
        };
    };
    getCurrentTenant: {
        parameters: {
            query?: never;
            header?: {
                /** @description Empresa activa. Opcional si el usuario pertenece a una sola; obligatoria si pertenece a varias (400 TENANT_REQUIRED). Una empresa ajena o inexistente responde 403 TENANT_FORBIDDEN. Con una API key es opcional y, si se envía, tiene que ser la empresa de la key (si no, 403 TENANT_FORBIDDEN). */
                "X-Tenant-Id"?: components["parameters"]["TenantId"];
            };
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Empresa activa. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Tenant"];
                };
            };
            400: components["responses"]["Problem"];
            401: components["responses"]["Problem"];
            403: components["responses"]["Problem"];
        };
    };
    getCurrentTenantSubscription: {
        parameters: {
            query?: never;
            header?: {
                /** @description Empresa activa. Opcional si el usuario pertenece a una sola; obligatoria si pertenece a varias (400 TENANT_REQUIRED). Una empresa ajena o inexistente responde 403 TENANT_FORBIDDEN. Con una API key es opcional y, si se envía, tiene que ser la empresa de la key (si no, 403 TENANT_FORBIDDEN). */
                "X-Tenant-Id"?: components["parameters"]["TenantId"];
            };
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Suscripción de la empresa activa. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["TenantSubscription"];
                };
            };
            400: components["responses"]["Problem"];
            401: components["responses"]["Problem"];
            403: components["responses"]["Problem"];
            404: components["responses"]["Problem"];
        };
    };
    listTaxpayers: {
        parameters: {
            query?: never;
            header?: {
                /** @description Empresa activa. Opcional si el usuario pertenece a una sola; obligatoria si pertenece a varias (400 TENANT_REQUIRED). Una empresa ajena o inexistente responde 403 TENANT_FORBIDDEN. Con una API key es opcional y, si se envía, tiene que ser la empresa de la key (si no, 403 TENANT_FORBIDDEN). */
                "X-Tenant-Id"?: components["parameters"]["TenantId"];
            };
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Lista de emisores. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Taxpayer"][];
                };
            };
            400: components["responses"]["Problem"];
            401: components["responses"]["Problem"];
            403: components["responses"]["Problem"];
        };
    };
    createTaxpayer: {
        parameters: {
            query?: never;
            header?: {
                /** @description Empresa activa. Opcional si el usuario pertenece a una sola; obligatoria si pertenece a varias (400 TENANT_REQUIRED). Una empresa ajena o inexistente responde 403 TENANT_FORBIDDEN. Con una API key es opcional y, si se envía, tiene que ser la empresa de la key (si no, 403 TENANT_FORBIDDEN). */
                "X-Tenant-Id"?: components["parameters"]["TenantId"];
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["CreateTaxpayerRequest"];
            };
        };
        responses: {
            /** @description Emisor creado. */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Taxpayer"];
                };
            };
            400: components["responses"]["Problem"];
            401: components["responses"]["Problem"];
            403: components["responses"]["Problem"];
            /** @description El RUC ya está registrado en la plataforma (errorCode RUC_ALREADY_REGISTERED). */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["Problem"];
                };
            };
            /** @description errorCode PRODUCTION_NOT_ENABLED: un emisor se da de alta en el ambiente de pruebas y pasa a producción con la activación. O RIMPE_REGIME_UNSUPPORTED. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["Problem"];
                };
            };
        };
    };
    getTaxpayer: {
        parameters: {
            query?: never;
            header?: {
                /** @description Empresa activa. Opcional si el usuario pertenece a una sola; obligatoria si pertenece a varias (400 TENANT_REQUIRED). Una empresa ajena o inexistente responde 403 TENANT_FORBIDDEN. Con una API key es opcional y, si se envía, tiene que ser la empresa de la key (si no, 403 TENANT_FORBIDDEN). */
                "X-Tenant-Id"?: components["parameters"]["TenantId"];
            };
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Emisor. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Taxpayer"];
                };
            };
            400: components["responses"]["Problem"];
            401: components["responses"]["Problem"];
            403: components["responses"]["Problem"];
            404: components["responses"]["Problem"];
        };
    };
    updateTaxpayer: {
        parameters: {
            query?: never;
            header?: {
                /** @description Empresa activa. Opcional si el usuario pertenece a una sola; obligatoria si pertenece a varias (400 TENANT_REQUIRED). Una empresa ajena o inexistente responde 403 TENANT_FORBIDDEN. Con una API key es opcional y, si se envía, tiene que ser la empresa de la key (si no, 403 TENANT_FORBIDDEN). */
                "X-Tenant-Id"?: components["parameters"]["TenantId"];
            };
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["UpdateTaxpayerRequest"];
            };
        };
        responses: {
            /** @description Emisor actualizado. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Taxpayer"];
                };
            };
            400: components["responses"]["Problem"];
            401: components["responses"]["Problem"];
            403: components["responses"]["Problem"];
            404: components["responses"]["Problem"];
        };
    };
    getProductionReadiness: {
        parameters: {
            query?: never;
            header?: {
                /** @description Empresa activa. Opcional si el usuario pertenece a una sola; obligatoria si pertenece a varias (400 TENANT_REQUIRED). Una empresa ajena o inexistente responde 403 TENANT_FORBIDDEN. Con una API key es opcional y, si se envía, tiene que ser la empresa de la key (si no, 403 TENANT_FORBIDDEN). */
                "X-Tenant-Id"?: components["parameters"]["TenantId"];
            };
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Estado de los requisitos. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ProductionReadiness"];
                };
            };
            400: components["responses"]["Problem"];
            401: components["responses"]["Problem"];
            403: components["responses"]["Problem"];
            404: components["responses"]["Problem"];
        };
    };
    activateProduction: {
        parameters: {
            query?: never;
            header?: {
                /** @description Empresa activa. Opcional si el usuario pertenece a una sola; obligatoria si pertenece a varias (400 TENANT_REQUIRED). Una empresa ajena o inexistente responde 403 TENANT_FORBIDDEN. Con una API key es opcional y, si se envía, tiene que ser la empresa de la key (si no, 403 TENANT_FORBIDDEN). */
                "X-Tenant-Id"?: components["parameters"]["TenantId"];
            };
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    /** @description El propietario declara que el SRI habilitó este RUC para emitir en producción. */
                    sriProductionAuthorized: boolean;
                };
            };
        };
        responses: {
            /** @description Emisor en producción. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ProductionReadiness"];
                };
            };
            400: components["responses"]["Problem"];
            401: components["responses"]["Problem"];
            403: components["responses"]["Problem"];
            404: components["responses"]["Problem"];
            /** @description errorCode PRODUCTION_REQUIREMENTS_NOT_MET. `errors` nombra lo que falta: certificate, testAuthorization o sriProductionAuthorized. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["Problem"];
                };
            };
        };
    };
    listEstablishments: {
        parameters: {
            query?: never;
            header?: {
                /** @description Empresa activa. Opcional si el usuario pertenece a una sola; obligatoria si pertenece a varias (400 TENANT_REQUIRED). Una empresa ajena o inexistente responde 403 TENANT_FORBIDDEN. Con una API key es opcional y, si se envía, tiene que ser la empresa de la key (si no, 403 TENANT_FORBIDDEN). */
                "X-Tenant-Id"?: components["parameters"]["TenantId"];
            };
            path: {
                taxpayerId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Lista de establecimientos. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Establishment"][];
                };
            };
            400: components["responses"]["Problem"];
            401: components["responses"]["Problem"];
            403: components["responses"]["Problem"];
            404: components["responses"]["Problem"];
        };
    };
    createEstablishment: {
        parameters: {
            query?: never;
            header?: {
                /** @description Empresa activa. Opcional si el usuario pertenece a una sola; obligatoria si pertenece a varias (400 TENANT_REQUIRED). Una empresa ajena o inexistente responde 403 TENANT_FORBIDDEN. Con una API key es opcional y, si se envía, tiene que ser la empresa de la key (si no, 403 TENANT_FORBIDDEN). */
                "X-Tenant-Id"?: components["parameters"]["TenantId"];
            };
            path: {
                taxpayerId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["CreateEstablishmentRequest"];
            };
        };
        responses: {
            /** @description Establecimiento creado. */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Establishment"];
                };
            };
            400: components["responses"]["Problem"];
            401: components["responses"]["Problem"];
            403: components["responses"]["Problem"];
            404: components["responses"]["Problem"];
            /** @description Código ya usado por el emisor (errorCode ESTABLISHMENT_CODE_TAKEN). */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["Problem"];
                };
            };
        };
    };
    listEmissionPoints: {
        parameters: {
            query: {
                establishmentId: string;
            };
            header?: {
                /** @description Empresa activa. Opcional si el usuario pertenece a una sola; obligatoria si pertenece a varias (400 TENANT_REQUIRED). Una empresa ajena o inexistente responde 403 TENANT_FORBIDDEN. Con una API key es opcional y, si se envía, tiene que ser la empresa de la key (si no, 403 TENANT_FORBIDDEN). */
                "X-Tenant-Id"?: components["parameters"]["TenantId"];
            };
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Lista de puntos de emisión. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["EmissionPoint"][];
                };
            };
            400: components["responses"]["Problem"];
            401: components["responses"]["Problem"];
            403: components["responses"]["Problem"];
            404: components["responses"]["Problem"];
        };
    };
    createEmissionPoint: {
        parameters: {
            query?: never;
            header?: {
                /** @description Empresa activa. Opcional si el usuario pertenece a una sola; obligatoria si pertenece a varias (400 TENANT_REQUIRED). Una empresa ajena o inexistente responde 403 TENANT_FORBIDDEN. Con una API key es opcional y, si se envía, tiene que ser la empresa de la key (si no, 403 TENANT_FORBIDDEN). */
                "X-Tenant-Id"?: components["parameters"]["TenantId"];
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["CreateEmissionPointRequest"];
            };
        };
        responses: {
            /** @description Punto de emisión creado. */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["EmissionPoint"];
                };
            };
            400: components["responses"]["Problem"];
            401: components["responses"]["Problem"];
            403: components["responses"]["Problem"];
            404: components["responses"]["Problem"];
            /** @description Código ya usado en el establecimiento (errorCode EMISSION_POINT_CODE_TAKEN). */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["Problem"];
                };
            };
        };
    };
    listIdentificationTypes: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Catálogo. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CodeName"][];
                };
            };
            400: components["responses"]["Problem"];
            401: components["responses"]["Problem"];
        };
    };
    listPaymentMethods: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Catálogo. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PaymentMethod"][];
                };
            };
            400: components["responses"]["Problem"];
            401: components["responses"]["Problem"];
        };
    };
    listTaxRates: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Catálogo. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["TaxRate"][];
                };
            };
            400: components["responses"]["Problem"];
            401: components["responses"]["Problem"];
        };
    };
    listCustomers: {
        parameters: {
            query?: {
                page?: number;
                size?: number;
                q?: string;
            };
            header?: {
                /** @description Empresa activa. Opcional si el usuario pertenece a una sola; obligatoria si pertenece a varias (400 TENANT_REQUIRED). Una empresa ajena o inexistente responde 403 TENANT_FORBIDDEN. Con una API key es opcional y, si se envía, tiene que ser la empresa de la key (si no, 403 TENANT_FORBIDDEN). */
                "X-Tenant-Id"?: components["parameters"]["TenantId"];
            };
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Página de clientes. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        items: components["schemas"]["Customer"][];
                        page: number;
                        size: number;
                        total: number;
                    };
                };
            };
            400: components["responses"]["Problem"];
            401: components["responses"]["Problem"];
            403: components["responses"]["Problem"];
        };
    };
    createCustomer: {
        parameters: {
            query?: never;
            header?: {
                /** @description Empresa activa. Opcional si el usuario pertenece a una sola; obligatoria si pertenece a varias (400 TENANT_REQUIRED). Una empresa ajena o inexistente responde 403 TENANT_FORBIDDEN. Con una API key es opcional y, si se envía, tiene que ser la empresa de la key (si no, 403 TENANT_FORBIDDEN). */
                "X-Tenant-Id"?: components["parameters"]["TenantId"];
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["CreateCustomerRequest"];
            };
        };
        responses: {
            /** @description Cliente creado. */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Customer"];
                };
            };
            400: components["responses"]["Problem"];
            401: components["responses"]["Problem"];
            403: components["responses"]["Problem"];
            409: components["responses"]["Problem"];
            422: components["responses"]["Problem"];
        };
    };
    getCustomer: {
        parameters: {
            query?: never;
            header?: {
                /** @description Empresa activa. Opcional si el usuario pertenece a una sola; obligatoria si pertenece a varias (400 TENANT_REQUIRED). Una empresa ajena o inexistente responde 403 TENANT_FORBIDDEN. Con una API key es opcional y, si se envía, tiene que ser la empresa de la key (si no, 403 TENANT_FORBIDDEN). */
                "X-Tenant-Id"?: components["parameters"]["TenantId"];
            };
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Cliente. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Customer"];
                };
            };
            400: components["responses"]["Problem"];
            401: components["responses"]["Problem"];
            403: components["responses"]["Problem"];
            404: components["responses"]["Problem"];
        };
    };
    updateCustomer: {
        parameters: {
            query?: never;
            header?: {
                /** @description Empresa activa. Opcional si el usuario pertenece a una sola; obligatoria si pertenece a varias (400 TENANT_REQUIRED). Una empresa ajena o inexistente responde 403 TENANT_FORBIDDEN. Con una API key es opcional y, si se envía, tiene que ser la empresa de la key (si no, 403 TENANT_FORBIDDEN). */
                "X-Tenant-Id"?: components["parameters"]["TenantId"];
            };
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["CreateCustomerRequest"];
            };
        };
        responses: {
            /** @description Cliente actualizado. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Customer"];
                };
            };
            400: components["responses"]["Problem"];
            401: components["responses"]["Problem"];
            403: components["responses"]["Problem"];
            404: components["responses"]["Problem"];
            409: components["responses"]["Problem"];
            422: components["responses"]["Problem"];
        };
    };
    deleteCustomer: {
        parameters: {
            query?: never;
            header?: {
                /** @description Empresa activa. Opcional si el usuario pertenece a una sola; obligatoria si pertenece a varias (400 TENANT_REQUIRED). Una empresa ajena o inexistente responde 403 TENANT_FORBIDDEN. Con una API key es opcional y, si se envía, tiene que ser la empresa de la key (si no, 403 TENANT_FORBIDDEN). */
                "X-Tenant-Id"?: components["parameters"]["TenantId"];
            };
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Cliente eliminado. */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            400: components["responses"]["Problem"];
            401: components["responses"]["Problem"];
            403: components["responses"]["Problem"];
            404: components["responses"]["Problem"];
            409: components["responses"]["Problem"];
        };
    };
    listProducts: {
        parameters: {
            query?: {
                page?: number;
                size?: number;
                q?: string;
            };
            header?: {
                /** @description Empresa activa. Opcional si el usuario pertenece a una sola; obligatoria si pertenece a varias (400 TENANT_REQUIRED). Una empresa ajena o inexistente responde 403 TENANT_FORBIDDEN. Con una API key es opcional y, si se envía, tiene que ser la empresa de la key (si no, 403 TENANT_FORBIDDEN). */
                "X-Tenant-Id"?: components["parameters"]["TenantId"];
            };
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Página de productos. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        items: components["schemas"]["Product"][];
                        page: number;
                        size: number;
                        total: number;
                    };
                };
            };
            400: components["responses"]["Problem"];
            401: components["responses"]["Problem"];
            403: components["responses"]["Problem"];
        };
    };
    createProduct: {
        parameters: {
            query?: never;
            header?: {
                /** @description Empresa activa. Opcional si el usuario pertenece a una sola; obligatoria si pertenece a varias (400 TENANT_REQUIRED). Una empresa ajena o inexistente responde 403 TENANT_FORBIDDEN. Con una API key es opcional y, si se envía, tiene que ser la empresa de la key (si no, 403 TENANT_FORBIDDEN). */
                "X-Tenant-Id"?: components["parameters"]["TenantId"];
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["CreateProductRequest"];
            };
        };
        responses: {
            /** @description Producto creado. */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Product"];
                };
            };
            400: components["responses"]["Problem"];
            401: components["responses"]["Problem"];
            403: components["responses"]["Problem"];
            409: components["responses"]["Problem"];
            422: components["responses"]["Problem"];
        };
    };
    getProduct: {
        parameters: {
            query?: never;
            header?: {
                /** @description Empresa activa. Opcional si el usuario pertenece a una sola; obligatoria si pertenece a varias (400 TENANT_REQUIRED). Una empresa ajena o inexistente responde 403 TENANT_FORBIDDEN. Con una API key es opcional y, si se envía, tiene que ser la empresa de la key (si no, 403 TENANT_FORBIDDEN). */
                "X-Tenant-Id"?: components["parameters"]["TenantId"];
            };
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Producto. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Product"];
                };
            };
            400: components["responses"]["Problem"];
            401: components["responses"]["Problem"];
            403: components["responses"]["Problem"];
            404: components["responses"]["Problem"];
        };
    };
    updateProduct: {
        parameters: {
            query?: never;
            header?: {
                /** @description Empresa activa. Opcional si el usuario pertenece a una sola; obligatoria si pertenece a varias (400 TENANT_REQUIRED). Una empresa ajena o inexistente responde 403 TENANT_FORBIDDEN. Con una API key es opcional y, si se envía, tiene que ser la empresa de la key (si no, 403 TENANT_FORBIDDEN). */
                "X-Tenant-Id"?: components["parameters"]["TenantId"];
            };
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["CreateProductRequest"];
            };
        };
        responses: {
            /** @description Producto actualizado. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Product"];
                };
            };
            400: components["responses"]["Problem"];
            401: components["responses"]["Problem"];
            403: components["responses"]["Problem"];
            404: components["responses"]["Problem"];
            409: components["responses"]["Problem"];
            422: components["responses"]["Problem"];
        };
    };
    deleteProduct: {
        parameters: {
            query?: never;
            header?: {
                /** @description Empresa activa. Opcional si el usuario pertenece a una sola; obligatoria si pertenece a varias (400 TENANT_REQUIRED). Una empresa ajena o inexistente responde 403 TENANT_FORBIDDEN. Con una API key es opcional y, si se envía, tiene que ser la empresa de la key (si no, 403 TENANT_FORBIDDEN). */
                "X-Tenant-Id"?: components["parameters"]["TenantId"];
            };
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Producto eliminado. */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            400: components["responses"]["Problem"];
            401: components["responses"]["Problem"];
            403: components["responses"]["Problem"];
            404: components["responses"]["Problem"];
            409: components["responses"]["Problem"];
        };
    };
    listCatalogImports: {
        parameters: {
            query?: {
                page?: number;
                size?: number;
            };
            header?: {
                /** @description Empresa activa. Opcional si el usuario pertenece a una sola; obligatoria si pertenece a varias (400 TENANT_REQUIRED). Una empresa ajena o inexistente responde 403 TENANT_FORBIDDEN. Con una API key es opcional y, si se envía, tiene que ser la empresa de la key (si no, 403 TENANT_FORBIDDEN). */
                "X-Tenant-Id"?: components["parameters"]["TenantId"];
            };
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Página de cargas. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        items: components["schemas"]["CatalogImport"][];
                        page: number;
                        size: number;
                        total: number;
                    };
                };
            };
            400: components["responses"]["Problem"];
            401: components["responses"]["Problem"];
            403: components["responses"]["Problem"];
        };
    };
    getCatalogImportTemplate: {
        parameters: {
            query?: never;
            header?: {
                /** @description Empresa activa. Opcional si el usuario pertenece a una sola; obligatoria si pertenece a varias (400 TENANT_REQUIRED). Una empresa ajena o inexistente responde 403 TENANT_FORBIDDEN. Con una API key es opcional y, si se envía, tiene que ser la empresa de la key (si no, 403 TENANT_FORBIDDEN). */
                "X-Tenant-Id"?: components["parameters"]["TenantId"];
            };
            path: {
                kind: components["schemas"]["CatalogImportKindPath"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Archivo .xlsx, como adjunto. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": string;
                };
            };
            400: components["responses"]["Problem"];
            401: components["responses"]["Problem"];
            403: components["responses"]["Problem"];
            404: components["responses"]["Problem"];
        };
    };
    previewCatalogImport: {
        parameters: {
            query?: never;
            header?: {
                /** @description Empresa activa. Opcional si el usuario pertenece a una sola; obligatoria si pertenece a varias (400 TENANT_REQUIRED). Una empresa ajena o inexistente responde 403 TENANT_FORBIDDEN. Con una API key es opcional y, si se envía, tiene que ser la empresa de la key (si no, 403 TENANT_FORBIDDEN). */
                "X-Tenant-Id"?: components["parameters"]["TenantId"];
            };
            path: {
                kind: components["schemas"]["CatalogImportKindPath"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["CatalogImportFile"];
            };
        };
        responses: {
            /** @description Resultado de la revisión, también cuando hay filas con errores. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CatalogImportPreview"];
                };
            };
            400: components["responses"]["Problem"];
            401: components["responses"]["Problem"];
            403: components["responses"]["Problem"];
            404: components["responses"]["Problem"];
            /** @description CATALOG_IMPORT_FILE_INVALID: no es un .xlsx legible, no sigue la plantilla, no tiene filas o pasa de 1.000 filas o de 700 KB. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["Problem"];
                };
            };
        };
    };
    confirmCatalogImport: {
        parameters: {
            query?: never;
            header?: {
                /** @description Empresa activa. Opcional si el usuario pertenece a una sola; obligatoria si pertenece a varias (400 TENANT_REQUIRED). Una empresa ajena o inexistente responde 403 TENANT_FORBIDDEN. Con una API key es opcional y, si se envía, tiene que ser la empresa de la key (si no, 403 TENANT_FORBIDDEN). */
                "X-Tenant-Id"?: components["parameters"]["TenantId"];
            };
            path: {
                kind: components["schemas"]["CatalogImportKindPath"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ConfirmCatalogImport"];
            };
        };
        responses: {
            /** @description Carga guardada. */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CatalogImport"];
                };
            };
            400: components["responses"]["Problem"];
            401: components["responses"]["Problem"];
            403: components["responses"]["Problem"];
            404: components["responses"]["Problem"];
            /** @description CATALOG_IMPORT_STALE: algún registro cambió desde la revisión, o esa carga ya se confirmó. No se guarda nada; hay que revisar de nuevo. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["Problem"];
                };
            };
            /** @description CATALOG_IMPORT_FILE_INVALID, CATALOG_IMPORT_HAS_ERRORS (hay filas con errores) o CATALOG_IMPORT_NO_CHANGES (todo está ya registrado igual). */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["Problem"];
                };
            };
        };
    };
    setEmissionPointSequence: {
        parameters: {
            query?: never;
            header?: {
                /** @description Empresa activa. Opcional si el usuario pertenece a una sola; obligatoria si pertenece a varias (400 TENANT_REQUIRED). Una empresa ajena o inexistente responde 403 TENANT_FORBIDDEN. Con una API key es opcional y, si se envía, tiene que ser la empresa de la key (si no, 403 TENANT_FORBIDDEN). */
                "X-Tenant-Id"?: components["parameters"]["TenantId"];
            };
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["SetSequenceRequest"];
            };
        };
        responses: {
            /** @description Secuencial fijado. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Sequence"];
                };
            };
            400: components["responses"]["Problem"];
            401: components["responses"]["Problem"];
            403: components["responses"]["Problem"];
            404: components["responses"]["Problem"];
            /** @description El contador ya emitió comprobantes (errorCode SEQUENCE_ALREADY_USED). */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["Problem"];
                };
            };
        };
    };
    issueInvoice: {
        parameters: {
            query?: never;
            header: {
                /** @description Empresa activa. Opcional si el usuario pertenece a una sola; obligatoria si pertenece a varias (400 TENANT_REQUIRED). Una empresa ajena o inexistente responde 403 TENANT_FORBIDDEN. Con una API key es opcional y, si se envía, tiene que ser la empresa de la key (si no, 403 TENANT_FORBIDDEN). */
                "X-Tenant-Id"?: components["parameters"]["TenantId"];
                /** @description Identifica el intento de emisión (hasta 100 caracteres: letras, dígitos y . _ : -). Repetirlo con el mismo cuerpo devuelve el mismo documento; con otro cuerpo responde 409 IDEMPOTENCY_KEY_REUSED. */
                "Idempotency-Key": string;
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["IssueInvoiceRequest"];
            };
        };
        responses: {
            /** @description Factura aceptada y reservada. */
            202: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["IssuedDocument"];
                };
            };
            400: components["responses"]["Problem"];
            401: components["responses"]["Problem"];
            403: components["responses"]["Problem"];
            404: components["responses"]["Problem"];
            409: components["responses"]["Problem"];
            /** @description Regla fiscal incumplida. errorCode: UNSUPPORTED_CURRENCY, INVALID_ISSUE_DATE, EMISSION_POINT_DISABLED, INVALID_LINE, AMOUNT_TOO_LARGE, TAX_RATE_UNKNOWN, PAYMENT_METHOD_UNKNOWN, INVALID_PAYMENT, INVALID_PAYMENT_TERM (plazo sin unidad o al revés), PAYMENTS_MISMATCH, FINAL_CONSUMER_LIMIT_EXCEEDED, SEQUENCE_EXHAUSTED o DOCUMENT_XML_INVALID (el XML generado no pasó el esquema del SRI; no se consume secuencial). */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["Problem"];
                };
            };
            429: components["responses"]["RateLimited"];
        };
    };
    issueCreditNote: {
        parameters: {
            query?: never;
            header: {
                /** @description Empresa activa. Opcional si el usuario pertenece a una sola; obligatoria si pertenece a varias (400 TENANT_REQUIRED). Una empresa ajena o inexistente responde 403 TENANT_FORBIDDEN. Con una API key es opcional y, si se envía, tiene que ser la empresa de la key (si no, 403 TENANT_FORBIDDEN). */
                "X-Tenant-Id"?: components["parameters"]["TenantId"];
                /** @description Identifica el intento de emisión (hasta 100 caracteres: letras, dígitos y . _ : -). Repetirlo con el mismo cuerpo devuelve el mismo documento; con otro cuerpo responde 409 IDEMPOTENCY_KEY_REUSED. */
                "Idempotency-Key": string;
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["IssueCreditNoteRequest"];
            };
        };
        responses: {
            /** @description Nota de crédito aceptada y reservada. */
            202: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["IssuedDocument"];
                };
            };
            /** @description Petición inválida. errorCode: VALIDATION_FAILED (también si una línea no tiene la forma de su caso o repite una línea de la factura), MODIFIED_DOCUMENT_REQUIRED (no viene invoiceId ni modifiedDocument con customerId, o vienen los dos, o invoiceId con customerId), IDEMPOTENCY_KEY_REQUIRED, IDEMPOTENCY_KEY_INVALID o MALFORMED_REQUEST. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["Problem"];
                };
            };
            401: components["responses"]["Problem"];
            403: components["responses"]["Problem"];
            /** @description El emisor, el punto de emisión, la factura (invoiceId), el cliente o un producto no existen en la empresa. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["Problem"];
                };
            };
            409: components["responses"]["Problem"];
            /** @description Regla fiscal incumplida. errorCode: MODIFIED_DOCUMENT_NOT_INVOICE (invoiceId no es una factura), MODIFIED_INVOICE_OTHER_ISSUER (la factura es de otro emisor de la empresa), MODIFIED_INVOICE_NOT_AUTHORIZED (la factura no está autorizada), INVALID_MODIFIED_DOCUMENT_DATE (la factura es posterior a la nota), CREDIT_LINE_UNKNOWN (la factura no tiene esa línea), CREDIT_LINE_EXCEEDS_INVOICE (cantidad o precio unitario mayor que el de la línea original, o descuento menor que el original prorrateado por la cantidad), CREDIT_EXCEEDS_INVOICE (con las notas de crédito vigentes de la factura se superaría su total), UNSUPPORTED_CURRENCY, INVALID_ISSUE_DATE, EMISSION_POINT_DISABLED, INVALID_LINE, AMOUNT_TOO_LARGE, TAX_RATE_UNKNOWN, SEQUENCE_EXHAUSTED o DOCUMENT_XML_INVALID (el XML generado no pasó el esquema del SRI; no se consume secuencial). */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["Problem"];
                };
            };
            429: components["responses"]["RateLimited"];
        };
    };
    issueDebitNote: {
        parameters: {
            query?: never;
            header: {
                /** @description Empresa activa. Opcional si el usuario pertenece a una sola; obligatoria si pertenece a varias (400 TENANT_REQUIRED). Una empresa ajena o inexistente responde 403 TENANT_FORBIDDEN. Con una API key es opcional y, si se envía, tiene que ser la empresa de la key (si no, 403 TENANT_FORBIDDEN). */
                "X-Tenant-Id"?: components["parameters"]["TenantId"];
                /** @description Identifica el intento de emisión (hasta 100 caracteres: letras, dígitos y . _ : -). Repetirlo con el mismo cuerpo devuelve el mismo documento; con otro cuerpo responde 409 IDEMPOTENCY_KEY_REUSED. */
                "Idempotency-Key": string;
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["IssueDebitNoteRequest"];
            };
        };
        responses: {
            /** @description Nota de débito aceptada y reservada. */
            202: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["IssuedDocument"];
                };
            };
            /** @description Petición inválida. errorCode: VALIDATION_FAILED, MODIFIED_DOCUMENT_REQUIRED (no viene invoiceId ni modifiedDocument con customerId, o vienen los dos, o invoiceId con customerId), IDEMPOTENCY_KEY_REQUIRED, IDEMPOTENCY_KEY_INVALID o MALFORMED_REQUEST. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["Problem"];
                };
            };
            401: components["responses"]["Problem"];
            403: components["responses"]["Problem"];
            /** @description El emisor, el punto de emisión, la factura (invoiceId) o el cliente no existen en la empresa. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["Problem"];
                };
            };
            409: components["responses"]["Problem"];
            /** @description Regla fiscal incumplida. errorCode: MODIFIED_DOCUMENT_NOT_INVOICE (invoiceId no es una factura), MODIFIED_INVOICE_OTHER_ISSUER (la factura es de otro emisor de la empresa), MODIFIED_INVOICE_NOT_AUTHORIZED (la factura no está autorizada), INVALID_MODIFIED_DOCUMENT_DATE (la factura es posterior a la nota), PAYMENT_METHOD_UNKNOWN, INVALID_PAYMENT_TERM (plazo sin unidad o al revés), PAYMENTS_MISMATCH (el pago no es igual al total), FINAL_CONSUMER_LIMIT_EXCEEDED (comprador consumidor final y total sobre el límite), TAX_RATE_UNKNOWN, INVALID_LINE (valor del motivo no positivo), AMOUNT_TOO_LARGE, UNSUPPORTED_CURRENCY, INVALID_ISSUE_DATE, EMISSION_POINT_DISABLED, SEQUENCE_EXHAUSTED o DOCUMENT_XML_INVALID (el XML generado no pasó el esquema del SRI; no se consume secuencial). */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["Problem"];
                };
            };
            429: components["responses"]["RateLimited"];
        };
    };
    listDocuments: {
        parameters: {
            query?: {
                page?: number;
                size?: number;
                /** @description Solo los comprobantes de este tipo; sin él salen todos. Un código desconocido responde 400. */
                documentType?: components["schemas"]["DocumentTypeCode"];
            };
            header?: {
                /** @description Empresa activa. Opcional si el usuario pertenece a una sola; obligatoria si pertenece a varias (400 TENANT_REQUIRED). Una empresa ajena o inexistente responde 403 TENANT_FORBIDDEN. Con una API key es opcional y, si se envía, tiene que ser la empresa de la key (si no, 403 TENANT_FORBIDDEN). */
                "X-Tenant-Id"?: components["parameters"]["TenantId"];
            };
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Página de comprobantes. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        items: components["schemas"]["DocumentSummary"][];
                        page: number;
                        size: number;
                        total: number;
                    };
                };
            };
            400: components["responses"]["Problem"];
            401: components["responses"]["Problem"];
            403: components["responses"]["Problem"];
        };
    };
    getDocument: {
        parameters: {
            query?: never;
            header?: {
                /** @description Empresa activa. Opcional si el usuario pertenece a una sola; obligatoria si pertenece a varias (400 TENANT_REQUIRED). Una empresa ajena o inexistente responde 403 TENANT_FORBIDDEN. Con una API key es opcional y, si se envía, tiene que ser la empresa de la key (si no, 403 TENANT_FORBIDDEN). */
                "X-Tenant-Id"?: components["parameters"]["TenantId"];
            };
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Comprobante. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Document"];
                };
            };
            400: components["responses"]["Problem"];
            401: components["responses"]["Problem"];
            403: components["responses"]["Problem"];
            404: components["responses"]["Problem"];
        };
    };
    downloadDocumentArtifact: {
        parameters: {
            query?: never;
            header?: {
                /** @description Empresa activa. Opcional si el usuario pertenece a una sola; obligatoria si pertenece a varias (400 TENANT_REQUIRED). Una empresa ajena o inexistente responde 403 TENANT_FORBIDDEN. Con una API key es opcional y, si se envía, tiene que ser la empresa de la key (si no, 403 TENANT_FORBIDDEN). */
                "X-Tenant-Id"?: components["parameters"]["TenantId"];
            };
            path: {
                id: string;
                /** @description xml-unsigned y xml-signed son el comprobante; sri-authorization es la respuesta del SRI que lo autorizó, tal como llegó. xml-authorized (el XML autorizado que se entrega al receptor) y ride (su representación impresa, en PDF) existen cuando el comprobante autorizado ya se archivó, poco después de pasar a AUTHORIZED. */
                kind: "xml-unsigned" | "xml-signed" | "sri-authorization" | "xml-authorized" | "ride";
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Contenido del artefacto. */
            200: {
                headers: {
                    /** @description SHA-256 del contenido, entre comillas. */
                    ETag?: string;
                    /** @description attachment, con un nombre como factura-001-001-000000123-ride.pdf. */
                    "Content-Disposition"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/xml": string;
                    "application/pdf": string;
                };
            };
            400: components["responses"]["Problem"];
            401: components["responses"]["Problem"];
            403: components["responses"]["Problem"];
            404: components["responses"]["Problem"];
        };
    };
    listDocumentDeliveries: {
        parameters: {
            query?: never;
            header?: {
                /** @description Empresa activa. Opcional si el usuario pertenece a una sola; obligatoria si pertenece a varias (400 TENANT_REQUIRED). Una empresa ajena o inexistente responde 403 TENANT_FORBIDDEN. Con una API key es opcional y, si se envía, tiene que ser la empresa de la key (si no, 403 TENANT_FORBIDDEN). */
                "X-Tenant-Id"?: components["parameters"]["TenantId"];
            };
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Entregas. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Delivery"][];
                };
            };
            400: components["responses"]["Problem"];
            401: components["responses"]["Problem"];
            403: components["responses"]["Problem"];
            404: components["responses"]["Problem"];
        };
    };
    requestDocumentDelivery: {
        parameters: {
            query?: never;
            header?: {
                /** @description Empresa activa. Opcional si el usuario pertenece a una sola; obligatoria si pertenece a varias (400 TENANT_REQUIRED). Una empresa ajena o inexistente responde 403 TENANT_FORBIDDEN. Con una API key es opcional y, si se envía, tiene que ser la empresa de la key (si no, 403 TENANT_FORBIDDEN). */
                "X-Tenant-Id"?: components["parameters"]["TenantId"];
            };
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["DeliveryRequest"];
            };
        };
        responses: {
            /** @description Entrega registrada en estado PENDING. */
            202: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Delivery"];
                };
            };
            400: components["responses"]["Problem"];
            401: components["responses"]["Problem"];
            403: components["responses"]["Problem"];
            404: components["responses"]["Problem"];
            /** @description No se puede entregar. errorCode: DOCUMENT_NOT_AUTHORIZED (el comprobante no está autorizado), DELIVERY_DISABLED (el envío por correo no está habilitado en la plataforma) o DELIVERY_LIMIT_REACHED (el comprobante ya tiene 10 entregas). */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["Problem"];
                };
            };
            /** @description errorCode DELIVERY_RECIPIENT_MISSING: el comprobante no tiene correo del cliente y no se indicó ninguna dirección. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["Problem"];
                };
            };
        };
    };
    retryDocument: {
        parameters: {
            query?: never;
            header?: {
                /** @description Empresa activa. Opcional si el usuario pertenece a una sola; obligatoria si pertenece a varias (400 TENANT_REQUIRED). Una empresa ajena o inexistente responde 403 TENANT_FORBIDDEN. Con una API key es opcional y, si se envía, tiene que ser la empresa de la key (si no, 403 TENANT_FORBIDDEN). */
                "X-Tenant-Id"?: components["parameters"]["TenantId"];
            };
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Reintento aceptado; el estado es el que tenía el comprobante. */
            202: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DocumentRetryAccepted"];
                };
            };
            400: components["responses"]["Problem"];
            401: components["responses"]["Problem"];
            403: components["responses"]["Problem"];
            404: components["responses"]["Problem"];
            /** @description El comprobante no admite reintento. errorCode: DOCUMENT_NOT_RETRYABLE. Solo se reintenta desde RESERVED, GENERATED, SIGNATURE_FAILED, SIGNED, SENDING o RECEIVED. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["Problem"];
                };
            };
        };
    };
    listDocumentSriAttempts: {
        parameters: {
            query?: never;
            header?: {
                /** @description Empresa activa. Opcional si el usuario pertenece a una sola; obligatoria si pertenece a varias (400 TENANT_REQUIRED). Una empresa ajena o inexistente responde 403 TENANT_FORBIDDEN. Con una API key es opcional y, si se envía, tiene que ser la empresa de la key (si no, 403 TENANT_FORBIDDEN). */
                "X-Tenant-Id"?: components["parameters"]["TenantId"];
            };
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Intentos ante el SRI. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SriAttempt"][];
                };
            };
            400: components["responses"]["Problem"];
            401: components["responses"]["Problem"];
            403: components["responses"]["Problem"];
            404: components["responses"]["Problem"];
        };
    };
    listCertificates: {
        parameters: {
            query: {
                taxpayerId: string;
            };
            header?: {
                /** @description Empresa activa. Opcional si el usuario pertenece a una sola; obligatoria si pertenece a varias (400 TENANT_REQUIRED). Una empresa ajena o inexistente responde 403 TENANT_FORBIDDEN. Con una API key es opcional y, si se envía, tiene que ser la empresa de la key (si no, 403 TENANT_FORBIDDEN). */
                "X-Tenant-Id"?: components["parameters"]["TenantId"];
            };
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Certificados del emisor. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Certificate"][];
                };
            };
            400: components["responses"]["Problem"];
            401: components["responses"]["Problem"];
            403: components["responses"]["Problem"];
            404: components["responses"]["Problem"];
        };
    };
    uploadCertificate: {
        parameters: {
            query?: never;
            header?: {
                /** @description Empresa activa. Opcional si el usuario pertenece a una sola; obligatoria si pertenece a varias (400 TENANT_REQUIRED). Una empresa ajena o inexistente responde 403 TENANT_FORBIDDEN. Con una API key es opcional y, si se envía, tiene que ser la empresa de la key (si no, 403 TENANT_FORBIDDEN). */
                "X-Tenant-Id"?: components["parameters"]["TenantId"];
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["UploadCertificateRequest"];
            };
        };
        responses: {
            /** @description Certificado aceptado. */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Certificate"];
                };
            };
            400: components["responses"]["Problem"];
            401: components["responses"]["Problem"];
            403: components["responses"]["Problem"];
            404: components["responses"]["Problem"];
            /** @description Certificado no utilizable. errorCode: CERTIFICATE_UNREADABLE (no es PKCS#12 o contraseña incorrecta), CERTIFICATE_NO_PRIVATE_KEY, CERTIFICATE_AMBIGUOUS, CERTIFICATE_KEY_MISMATCH, CERTIFICATE_EXPIRED, CERTIFICATE_NOT_YET_VALID o CERTIFICATE_KEY_UNSUPPORTED. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["Problem"];
                };
            };
        };
    };
    listWebhookSubscriptions: {
        parameters: {
            query?: never;
            header?: {
                /** @description Empresa activa. Opcional si el usuario pertenece a una sola; obligatoria si pertenece a varias (400 TENANT_REQUIRED). Una empresa ajena o inexistente responde 403 TENANT_FORBIDDEN. Con una API key es opcional y, si se envía, tiene que ser la empresa de la key (si no, 403 TENANT_FORBIDDEN). */
                "X-Tenant-Id"?: components["parameters"]["TenantId"];
            };
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Suscripciones. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["WebhookSubscription"][];
                };
            };
            400: components["responses"]["Problem"];
            401: components["responses"]["Problem"];
            403: components["responses"]["Problem"];
        };
    };
    createWebhookSubscription: {
        parameters: {
            query?: never;
            header?: {
                /** @description Empresa activa. Opcional si el usuario pertenece a una sola; obligatoria si pertenece a varias (400 TENANT_REQUIRED). Una empresa ajena o inexistente responde 403 TENANT_FORBIDDEN. Con una API key es opcional y, si se envía, tiene que ser la empresa de la key (si no, 403 TENANT_FORBIDDEN). */
                "X-Tenant-Id"?: components["parameters"]["TenantId"];
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["WebhookSubscriptionInput"];
            };
        };
        responses: {
            /** @description Suscripción creada. */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CreatedWebhookSubscription"];
                };
            };
            400: components["responses"]["Problem"];
            401: components["responses"]["Problem"];
            403: components["responses"]["Problem"];
            /** @description errorCode WEBHOOKS_DISABLED (la instalación no tiene habilitados los avisos) o WEBHOOK_LIMIT_REACHED (la empresa ya tiene 10 suscripciones). */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["Problem"];
                };
            };
            422: components["responses"]["Problem"];
        };
    };
    updateWebhookSubscription: {
        parameters: {
            query?: never;
            header?: {
                /** @description Empresa activa. Opcional si el usuario pertenece a una sola; obligatoria si pertenece a varias (400 TENANT_REQUIRED). Una empresa ajena o inexistente responde 403 TENANT_FORBIDDEN. Con una API key es opcional y, si se envía, tiene que ser la empresa de la key (si no, 403 TENANT_FORBIDDEN). */
                "X-Tenant-Id"?: components["parameters"]["TenantId"];
            };
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["WebhookSubscriptionInput"] & {
                    enabled: boolean;
                };
            };
        };
        responses: {
            /** @description Suscripción actualizada. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["WebhookSubscription"];
                };
            };
            400: components["responses"]["Problem"];
            401: components["responses"]["Problem"];
            403: components["responses"]["Problem"];
            404: components["responses"]["Problem"];
            409: components["responses"]["Problem"];
            422: components["responses"]["Problem"];
        };
    };
    deleteWebhookSubscription: {
        parameters: {
            query?: never;
            header?: {
                /** @description Empresa activa. Opcional si el usuario pertenece a una sola; obligatoria si pertenece a varias (400 TENANT_REQUIRED). Una empresa ajena o inexistente responde 403 TENANT_FORBIDDEN. Con una API key es opcional y, si se envía, tiene que ser la empresa de la key (si no, 403 TENANT_FORBIDDEN). */
                "X-Tenant-Id"?: components["parameters"]["TenantId"];
            };
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Borrada. */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            400: components["responses"]["Problem"];
            401: components["responses"]["Problem"];
            403: components["responses"]["Problem"];
            404: components["responses"]["Problem"];
        };
    };
    listWebhookDeliveries: {
        parameters: {
            query?: {
                page?: number;
                size?: number;
            };
            header?: {
                /** @description Empresa activa. Opcional si el usuario pertenece a una sola; obligatoria si pertenece a varias (400 TENANT_REQUIRED). Una empresa ajena o inexistente responde 403 TENANT_FORBIDDEN. Con una API key es opcional y, si se envía, tiene que ser la empresa de la key (si no, 403 TENANT_FORBIDDEN). */
                "X-Tenant-Id"?: components["parameters"]["TenantId"];
            };
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Página de avisos. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["WebhookDeliveryPage"];
                };
            };
            400: components["responses"]["Problem"];
            401: components["responses"]["Problem"];
            403: components["responses"]["Problem"];
            404: components["responses"]["Problem"];
        };
    };
    retryWebhookDelivery: {
        parameters: {
            query?: never;
            header?: {
                /** @description Empresa activa. Opcional si el usuario pertenece a una sola; obligatoria si pertenece a varias (400 TENANT_REQUIRED). Una empresa ajena o inexistente responde 403 TENANT_FORBIDDEN. Con una API key es opcional y, si se envía, tiene que ser la empresa de la key (si no, 403 TENANT_FORBIDDEN). */
                "X-Tenant-Id"?: components["parameters"]["TenantId"];
            };
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description El aviso volvió a la cola. */
            202: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            400: components["responses"]["Problem"];
            401: components["responses"]["Problem"];
            403: components["responses"]["Problem"];
            404: components["responses"]["Problem"];
            /** @description errorCode WEBHOOK_DELIVERY_NOT_RETRYABLE (el aviso no está fallido), WEBHOOK_SUBSCRIPTION_DISABLED (su suscripción está desactivada) o WEBHOOKS_DISABLED. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["Problem"];
                };
            };
        };
    };
    testWebhookSubscription: {
        parameters: {
            query?: never;
            header?: {
                /** @description Empresa activa. Opcional si el usuario pertenece a una sola; obligatoria si pertenece a varias (400 TENANT_REQUIRED). Una empresa ajena o inexistente responde 403 TENANT_FORBIDDEN. Con una API key es opcional y, si se envía, tiene que ser la empresa de la key (si no, 403 TENANT_FORBIDDEN). */
                "X-Tenant-Id"?: components["parameters"]["TenantId"];
            };
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Aviso de prueba anotado. */
            202: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["WebhookDelivery"];
                };
            };
            400: components["responses"]["Problem"];
            401: components["responses"]["Problem"];
            403: components["responses"]["Problem"];
            404: components["responses"]["Problem"];
            /** @description WEBHOOKS_DISABLED (la instalación no envía avisos), WEBHOOK_SUBSCRIPTION_DISABLED (la suscripción está apagada) o WEBHOOK_TEST_PENDING (ya hay un aviso de prueba en camino). */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["Problem"];
                };
            };
        };
    };
    rotateWebhookSecret: {
        parameters: {
            query?: never;
            header?: {
                /** @description Empresa activa. Opcional si el usuario pertenece a una sola; obligatoria si pertenece a varias (400 TENANT_REQUIRED). Una empresa ajena o inexistente responde 403 TENANT_FORBIDDEN. Con una API key es opcional y, si se envía, tiene que ser la empresa de la key (si no, 403 TENANT_FORBIDDEN). */
                "X-Tenant-Id"?: components["parameters"]["TenantId"];
            };
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Secreto nuevo. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        secret: string;
                        /** Format: date-time */
                        previousSecretExpiresAt: string;
                    };
                };
            };
            400: components["responses"]["Problem"];
            401: components["responses"]["Problem"];
            403: components["responses"]["Problem"];
            404: components["responses"]["Problem"];
        };
    };
    listApiKeys: {
        parameters: {
            query?: never;
            header?: {
                /** @description Empresa activa. Opcional si el usuario pertenece a una sola; obligatoria si pertenece a varias (400 TENANT_REQUIRED). Una empresa ajena o inexistente responde 403 TENANT_FORBIDDEN. Con una API key es opcional y, si se envía, tiene que ser la empresa de la key (si no, 403 TENANT_FORBIDDEN). */
                "X-Tenant-Id"?: components["parameters"]["TenantId"];
            };
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description API keys. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiKey"][];
                };
            };
            400: components["responses"]["Problem"];
            401: components["responses"]["Problem"];
            403: components["responses"]["Problem"];
        };
    };
    createApiKey: {
        parameters: {
            query?: never;
            header?: {
                /** @description Empresa activa. Opcional si el usuario pertenece a una sola; obligatoria si pertenece a varias (400 TENANT_REQUIRED). Una empresa ajena o inexistente responde 403 TENANT_FORBIDDEN. Con una API key es opcional y, si se envía, tiene que ser la empresa de la key (si no, 403 TENANT_FORBIDDEN). */
                "X-Tenant-Id"?: components["parameters"]["TenantId"];
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["CreateApiKeyRequest"];
            };
        };
        responses: {
            /** @description API key creada. */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CreatedApiKey"];
                };
            };
            400: components["responses"]["Problem"];
            401: components["responses"]["Problem"];
            403: components["responses"]["Problem"];
            /** @description errorCode API_KEY_LIMIT (ya hay 10 activas) o API_KEY_NAME_TAKEN (nombre en uso). */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["Problem"];
                };
            };
        };
    };
    revokeApiKey: {
        parameters: {
            query?: never;
            header?: {
                /** @description Empresa activa. Opcional si el usuario pertenece a una sola; obligatoria si pertenece a varias (400 TENANT_REQUIRED). Una empresa ajena o inexistente responde 403 TENANT_FORBIDDEN. Con una API key es opcional y, si se envía, tiene que ser la empresa de la key (si no, 403 TENANT_FORBIDDEN). */
                "X-Tenant-Id"?: components["parameters"]["TenantId"];
            };
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Revocada. */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            400: components["responses"]["Problem"];
            401: components["responses"]["Problem"];
            403: components["responses"]["Problem"];
            404: components["responses"]["Problem"];
        };
    };
    listOfferedPlans: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Planes ofrecidos. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PublicPlan"][];
                };
            };
        };
    };
    listPlans: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Planes. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Plan"][];
                };
            };
            401: components["responses"]["Problem"];
            403: components["responses"]["Problem"];
        };
    };
    createPlan: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["PlanInput"];
            };
        };
        responses: {
            /** @description Plan creado. */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Plan"];
                };
            };
            400: components["responses"]["Problem"];
            401: components["responses"]["Problem"];
            403: components["responses"]["Problem"];
            409: components["responses"]["Problem"];
        };
    };
    updatePlan: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                code: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["PlanInput"];
            };
        };
        responses: {
            /** @description Plan actualizado. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Plan"];
                };
            };
            400: components["responses"]["Problem"];
            401: components["responses"]["Problem"];
            403: components["responses"]["Problem"];
            404: components["responses"]["Problem"];
            409: components["responses"]["Problem"];
            422: components["responses"]["Problem"];
        };
    };
    listSubscriptions: {
        parameters: {
            query?: {
                page?: number;
                size?: number;
                q?: string;
                status?: components["schemas"]["SubscriptionStatus"];
                payment?: components["schemas"]["PaymentStatus"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Página de suscripciones. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        items: components["schemas"]["Subscription"][];
                        page: number;
                        size: number;
                        total: number;
                    };
                };
            };
            400: components["responses"]["Problem"];
            401: components["responses"]["Problem"];
            403: components["responses"]["Problem"];
        };
    };
    getSubscription: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenantId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Suscripción. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Subscription"];
                };
            };
            401: components["responses"]["Problem"];
            403: components["responses"]["Problem"];
            404: components["responses"]["Problem"];
        };
    };
    updateSubscription: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenantId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["UpdateSubscriptionRequest"];
            };
        };
        responses: {
            /** @description Suscripción actualizada. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Subscription"];
                };
            };
            400: components["responses"]["Problem"];
            401: components["responses"]["Problem"];
            403: components["responses"]["Problem"];
            404: components["responses"]["Problem"];
            422: components["responses"]["Problem"];
        };
    };
    listSubscriptionPayments: {
        parameters: {
            query?: {
                page?: number;
                size?: number;
            };
            header?: never;
            path: {
                tenantId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Página de pagos. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        items: components["schemas"]["SubscriptionPayment"][];
                        page: number;
                        size: number;
                        total: number;
                    };
                };
            };
            400: components["responses"]["Problem"];
            401: components["responses"]["Problem"];
            403: components["responses"]["Problem"];
            404: components["responses"]["Problem"];
        };
    };
    registerSubscriptionPayment: {
        parameters: {
            query?: never;
            header: {
                /** @description Identifica el registro del pago (hasta 100 caracteres: letras, dígitos y . _ : -). Repetirlo con el mismo cuerpo devuelve el mismo pago; con otro cuerpo responde 409 IDEMPOTENCY_KEY_REUSED. */
                "Idempotency-Key": string;
            };
            path: {
                tenantId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["RegisterPaymentRequest"];
            };
        };
        responses: {
            /** @description Pago registrado. */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SubscriptionPayment"];
                };
            };
            400: components["responses"]["Problem"];
            401: components["responses"]["Problem"];
            403: components["responses"]["Problem"];
            404: components["responses"]["Problem"];
            409: components["responses"]["Problem"];
            422: components["responses"]["Problem"];
        };
    };
    voidSubscriptionPayment: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenantId: string;
                paymentId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["VoidPaymentRequest"];
            };
        };
        responses: {
            /** @description Pago anulado. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["VoidedPayment"];
                };
            };
            400: components["responses"]["Problem"];
            401: components["responses"]["Problem"];
            403: components["responses"]["Problem"];
            404: components["responses"]["Problem"];
            409: components["responses"]["Problem"];
        };
    };
    runTick: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Resumen del tick. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["TickSummary"];
                };
            };
            401: components["responses"]["Problem"];
            404: components["responses"]["Problem"];
            429: components["responses"]["RateLimited"];
            500: components["responses"]["Problem"];
        };
    };
}
