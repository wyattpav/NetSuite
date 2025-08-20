/**
 * wpe_esm_config.js
 * @NApiVersion 2.1
 * @NModuleScope Public
 */

define(['N/url'], function (url) {
    /**
     * This class will store all the config and constants for ESM
     *
     * Usage:
     *          var esmConfig = new ESMConfig();
     *          log.debug({
     *               title: 'Default vendor employee frequency',
     *               details: esmConfig.defaults.VENDOR_EMPLOYEE.DEFAULT_SUBSCRIPTION_FREQUENCY
     *           });
     * History:
     * Blake Versiga: Created
     *
     *  Version     Date        Author              Remarks
     *  0.1         2/17/2021   Blake Versiga       Initial Create
     *  0.2         8/27/2021   Blake Versiga       Added PUBSUB URLs
     *  0.3         1/12/2022   Blake Versiga       Added environment options for DEV2, SB1, and SB3
     *  0.4         1/12/2022   Blake Versiga       Added Share A Sale
     *  0.5         2/24/2022   Blake Versiga       Added Contact.Role
     *  1.0         5/02/2022   Jason Claxton       Cleaned up keys and values across all environments
     *  1.1         6/16/2022   Blake Versiga       Changed for coding standards
     *  1.2         7/17/2022   David Papismedov    Added EmployeeIds for David, Blake, and Jason for all environments
     *  1.3         10/17/2022  Blake Versiga       Added Slack configuration settings.
     *  1.4         10/17/2022  Jason Claxton       Added Avatax Tax Group AVATAX - CAN configuration settings.
     *  1.5         10/17/2022  Blake Versiga       Added NONTAXABLE tax code.
     *  1.6         10/18/2022  David Papismedov    Added Regions
     *  1.7         12/05/2022  Jason Claxton       Added UpDown Hold Music
     */

    return class ESMConfig {
        'use strict';

        constructor(overrideEnvironment) {
            let environmentOverride = (overrideEnvironment || '').toLowerCase();
            let environment = '';
            this.defaults = {
                DEFAULT_ENVIRONMENT: '',
                DEFAULT_SUBSIDIARY: '',
                FLYWHEEL_SUBSIDIARY: '',
                DEFAULT_LOCATION: '',
                DEFAULT_DEPARTMENT: '',
                DEFAULT_CURRENCY: '',
                DEFAULT_CURRENCY_LIST: '',
                DEFAULT_CURRENCY_STRING: '',
                DEFAULT_BILLING_ACCOUNT_SCHEDULE: '',
                DEFAULT_SUBSCRIPTION_INITIAL_TERM: '',
                DEFAULT_BAD_DEBT_ACCOUNT_ID: '',
                BAD_DEBT_DIRECT_POSTING_ITEM: '',
                BAD_DEBT_ADJUSTMENT_ITEM: '',
                DEFERRED_REVENUE_SHARED_PLANS_ITEM: '',
                WIRE_TRANSFER_BANK_FEES_DIRECT_POSTING_ITEM: '',
                CHARGEBACK_DIRECT_POSTING_ITEM: '',
                VENDOR_EMPLOYEE: {
                    DEFAULT_SUBSCRIPTION_FREQUENCY: '',
                    DEFAULT_SUBSCRIPTION_FAMILY_PLAN_ID: '',
                    DEFAULT_SUBSCRIPTION_PLAN_ID: ''
                },
                DEFAULT_CUSTOMER_PUB_SUB_TOPIC_URL: '',
                DEFAULT_SUBSCRIPTION_PUB_SUB_TOPIC_URL: '',
                DEFAULT_CUSTOMER_MIGRATION_PUB_SUB_TOPIC_URL: '',
                DEFAULT_PUB_SUB_GOOGLE_TOKEN_RECORD_ID: '',
                DEFAULT_CUSTOMER_CATEGORY_STANDARD_ID: '',
                PRIMARY_CONTACT_ID: '',
                BILLING_CONTACT_ID: '',
                DEFAULT_MAX_DAYS_WITH_UNPAID_BALANCE: '', // * BV * 03-16-2021 * BIZSYS-470
                DEFAULT_MAX_DAYS_BEFORE_MOVE_BAD_DEBT_TO_GL: '',
                DEFAULT_COUPON_REVREC_RULE: '',
                DEFAULT_CUSTOMER_CATEGORY_EMPLOYEE_ID: '',

                DISCOUNTS: {
                    DISCOUNT_ITEM: ''
                },

                GL_ACCOUNTS: {
                    UNDEPOSITED_FUNDS: '',
                    AR_ACCOUNT: '',
                    AR_ACCOUNT_JPMC: '',
                    DEFERRED_REVENUE_COUPONS: '',
                    REVENUE_COUPONS: '',
                    CASH_SQUARE_1_CHECKING: '',
                    CASH_JPMC_OPERATING_ACCOUNT: '',
                    CASH_JPMC_FLYWHEEL_OPERATING_ACCOUNT: '',
                    SHORT_TERM_TAX_LIABILITY: '',
                    TAXES_SALES_USE_TAX: ''
                },
                PAYMENT_SOURCE_STRIPE: 'Stripe',
                PAYMENT_SOURCE_CYBERSOURCE: 'Cybersource',
                PAYMENT_INSTRUMENT_TOKEN_METHOD_ID: '',
                PAYMENT_INSTRUMENT_TOKEN_FAMILY_ID: '',
                PAYMENT_INSTRUMENT_STRIPE_PAYMENT_CARD_TOKEN_METHOD_ID: '',
                PAYMENT_INSTRUMENT_STRIPE_DUMMY_GATEWAY_TOKEN_FAMILY_ID: '',
                DEFAULT_CUSTOMER_TERM_ON_RECEIPT: '',
                DEFAULT_CUSTOMER_TERM_ON_RECEIPT_3DS: '',
                DEFAULT_CUSTOMER_TERM_NET_30: '',
                DEFAULT_CUSTOMER_AWS_TERM: '',
                GLOBAL_INGRESS_BETA_ITEM: '',
                COUNTRY_INVOICE_DATA: '',
                VENDOR_CATEGORY_EMPLOYEE: '',
                VENDOR_CATEGORY_CONTRACTOR: '',
                VENDOR_CATEGORY_CONTINGENT_WORKER: '',
                PAY_INVOICE_DEPLOYMENT_ID: '',
                SEND_CUSTOMER_EMAIL_ON_PAYMENT_FAILURE: '',
                PAYMENT_DAYS_TO_RETRY: [],
                BILLING_EMAIL: '',
                SIGNUP_LINK: '',
                WPE_PROMOTION_DETAIL_RECTYPE: '',
                WORKDAY_RESTLET_USER: '',
                HOST_KEY_TOOL_URL: '',
                BUI_ACCOUNT_LINK: '',
                STRIPE_URL: '',
                STRIPE_BALANCE_TRANSACTION_URL: '',
                STRIPE_CHARGES_URL: '',
                STRIPE_REFUNDS_URL: '',
                STRIPE_REFUNDS_CHARGE_URL: '',
                STRIPE_DISPUTE_CHARGES_URL: '',
                STRIPE_DISPUTE_URL: '',
                STRIPE_CUSTOMERS_URL: '',
                STRIPE_PAYMENT_INTENTS_URL: '',
                STRIPE_CONFIRM_PAYMENT_INTENTS_URL: '',
                STRIPE_CREATE_CUSTOMER_URL: '',
                STRIPE_CREATE_PAYMENT_METHOD_URL: '',
                DATA_CENTER_NAME: ''
            };

            this.departments = {
                SALES: '',
                FINANCE_AND_ACCOUNTING: ''
            };

            this.subscriptionTerms = {
                ONE_WEEK: '',
                SEVEN_DAYS: '',
                CUSTOM_TERM: '',
                EVERGREEN_TERM: '',
                EVERGREEN_YEARLY: '',
                MONTHLY: ''
            };

            this.communications = {
                SEND_SUBSCRIPTION_COMMUNICATION_TO_SALES_MGR: '',
                EMAIL_DAYS_BEFORE_SUBSCRIPTION_EXPIRATION_REMINDER: '',
                WPE_CUSTOMER_INVOICE_EMAIL_TEMPLATE_ID: '',
                WPE_CUSTOMER_INVOICE_EMAIL_AUTHOR_ID: '',
                WPE_CUSTOMER_SALES_ORDER_EMAIL_TEMPLATE_ID: '',
                WPE_CUSTOMER_FAILED_PAYMENT_TEMPLATE_ID: '',
                WPE_CUSTOMER_FAILED_SIGNUP_PAYMENT_TEMPLATE_ID: '',
                WPE_CASH_APPLICATION_SUMMARY_EMAIL_RECIPIENTS: '',
                CYBERSOURCE_AUTH_CUSTOMER_ERROR_MESSAGE: '',
                WPE_CUSTOMER_MISSING_PAYMENT_INSTRUMENT_TEMPLATE_ID: '',
                GENERIC_AUTH_CUSTOMER_ERROR_MESSAGE: '',
                GENERIC_CUSTOMER_PAYMENT_FAILED_MESSAGE: ''

            };
            this.PAYMENT_PROCESSOR_AUTHENTICATION_ERRORS = [];
            this.employees = {
                BSG: ''
            };

            this.o2c = {
                DAYS_BEFORE_SPECIAL_PROJECT_EXPIRES: '',
                CONTACT_EMAIL: ''
            };

            this.planTypes = {
                UPGRADE: '',
                DOWNGRADE: ''
            };

            this.JPMC = {
                CHARGEBACKS: '',
                CHECKS: '',
                PROCESSED_CHARGEBACKS: '',
                PROCESSED_CHECKS: '',
                PROCESSED_WIRES: '',
                WIRES: '',
                EXCEPTIONREPORTS: ''
            };

            this.SHARE_A_SALE = {
                MERCHANT_ID: '',
                TOKEN: '',
                SECRET: '',
                VERSION: '',
                BASE_URL: '',
                SPECIAL_ARRANGEMENTS: [],
                AFFILIATE_COMMISION_DAYS: 60
            };

            this.CONTACT_ROLE = {
                PRIMARY_ID: '',
                BILLING_ID: '',
                PAYMENT_INSTRUMENT_ID: ''
            };

            this.CLASSIC_REVREC = {
                SERVICE_ITEM_FOR_ACCOUNTING: 0
            };

            this.CUSTOMER_STATUS = {
                CLOSED_WON: '',
                LOST_CUSTOMER: '',
                RENEWAL: ''
            };

            this.CHARGEBACK_STATES = {
                CREATED: '',
                EVIDENCE_SUBMITTED: '',
                NEEDS_MORE_INFORMATION: '',
                WON: '',
                LOST: '',
                CLOSED: ''
            };

            this.CHARGE_STATUS = {
                ONETIME: '',
                RECURRING: '',
                USAGE: ''
            };

            this.TAX_AGENCY = {
                AVALARA: ''
            };

            this.TAX_CODES = {
                AVATAX: '',
                AVATAX_CAN: '',
                NONTAXABLE: '',
                UNDEF_CAN: ''
            };

            this.TAX_GROUPS = {
                CA_PST_BC: '',
                CA_PST_SK: '',
                UNDEF_CAN: ''
            };

            this.employeeIds = {
                DAVID: '',
                BLAKE: '',
                JASON: '',
                VLAD: ''
            };

            this.JPMC_SFTP = {
                UNZIP_WITH_PASSWORD_URL: 'https://mis-devops-unzip-jajjfonzzq-uc.a.run.app/unzip?token=',
                HOST_KEY: '',
                URL: '',
                NETSUITE_KEY_ID: '',
                DOWNLOADED_FILE_FOLDER: '',
                CSV_FILE_FOLDER: '',
                CSV_PROCESSED_FILE_FOLDER: '',
                SFTP_USERNAME: '',
                SFTP_PASSWORD: '',
                SFTP_PORT: ''
            };

            this.AMEX_SFTP = {
                URL: '',
                DOWNLOADED_FILE_FOLDER: '',
                CSV_PROCESSED_FILE_FOLDER: '',
                SFTP_USERNAME: '',
                SFTP_PASSWORD: '',
                SFTP_PORT: ''
            };

            this.CUSTOMER_CATEGORY = {
                AGENCY: '',
                AWS_MARKETPLACE: '',
                EMPLOYEE: '',
                ENTERPRISE_WHITE_GLOVE: '',
                SMB: '',
                STANDARD: ''
            };

            this.SLACK_MESSAGE = {
                ENABLE_NSDEV: false,
                ENABLE_NETSUITE_ADMINS: false,
                ENABLE_NETSUITE_ERRORS: false,
                ENABLE_MIGRATION_ERROR: false
            };
            this.FILE_CABINET = {
                CONTACTS_UPLOAD_FOLDER_ID: '',
                CONTACTS_PROCESSED_FOLDER_ID: '',
                USER_DOCUMENTS_FOLDER: '',
                CUSTOMER_SUBSCRIPTION_PROFILES: ''
            };

            this.UPGRADE_DOWNGRADE_HOLD_MUSIC = {
                iNeedADollarUrl: '',
                moneyUrl: '',
                forTheLoveOfMoneyUrl: ''
            };

            this.RECURRENCE = {
                MONTHLY: '',
                ANNUALLY: '',
                QUARTERLY: ''
            };

            this.SUBSCRIPTION_LINE_TYPE = {
                ONETIME: '1',
                RECURRING: '2',
                USAGE: '3'
            };

            this.MIGRATION_STATES = [
                'UNPROCESSED',
                'MIGRATION_INITIATED',
                'MIGRATION_INITIATION_SENT',
                'READY_TO_MIGRATE',
                'VALIDATING_MIGRATION_DATA',
                'MIGRATION_IN_PROGRESS',
                'POST_MIGRATION',
                'POST_MIGRATION_SENT',
                'MIGRATION_COMPLETE'
            ];

            this.ADD_ON_PRICE_RECURRENCE = {
                MONTHLY: '',
                YEARLY: '',
                ANNUALLY: '',
                QUARTERLY: ''
            };

            this.PROMOTION_STATUS = {
                ACTIVE: '',
                INACTIVE: '',
                EXPIRED: ''
            };

            this.NSDEV_GROUP = '';

            this.SALES_ORDER_DISCOUNT_DESCRIPTION_ITEM = '';
            this.FILE_CABINET.WORKDAY_FOLDER_ID = '';

            this.JE_APPROVER = {
                CHARGEBACKS: ''
            };
            this.PRICEBOOK_REGION_BASE = '';
            this.PRICEBOOK_REGION_GER = '';

            this.ATE_INTEGRATION_AGENCY_ID_URL = '';
            this.ATE_INTEGRATION_AGENCY_ID_TOKEN = '';

            this.GOOD_FAITH_CREDITS = {
                GOOD_FAITH_CREDIT_BILLING: '',
                GOOD_FAITH_CREDIT_BILLING_FOREIGN: ''
            };

            this.SUBSCRIPTION_PLAN = {
                SERVER_TYPE_SHARED: '',
                SERVER_TYPE_DEDICATED: ''
            };

            this.PAYMENT_OPTIONS = {
                CASH: '',
                CHECK: '',
                WIRE_TRANSFER: ''
            };

            this.CHANGE_ORDER_REASON = {
                NEW_SUBSCRIPTION: '',
                UPGRADED_SUBSCRIPTION: '',
                DOWNGRADED_SUBSCRIPTION: '',
                PROJECT_START: '',
                PROJECT_END: '',
                UNPAID: '',
                BAD_DEBT: '',
                BAD_DEBT_PAID: '',
                ADD_ON_MODIFICATION: '',
                CUSTOMER_TERMINATION: ''
            };

            this.MIGRATION_UPDATE_URL = '';
            this.MIGRATION_UPDATE_EMAIL_TEMPLATE = '';
            this.MIGRATION_PROMOTION_TEMPLATE = '';

            this.PAYMENT_METHODS = {
                STRIPE: 0,
                CASH: 1,
                CHECK: 2,
                WIRE_TRANSFER: 0
            };

            this.PAYMENT_OPTIONS = {
                STRIPE: 0
            };

            this.DUMMY_ITEM_FOR_CLOSING_SALES_ORDER = '';

            if (this.isNullOrWhitespace(environmentOverride)) {
                let host = url
                    .resolveDomain({
                        hostType: url.HostType.APPLICATION
                    })
                    .toLowerCase();

                if (this.startsWith(host, 'tstdrv1514176')) {
                    environment = 'development';
                } else if (this.startsWith(host, 'tstdrv1514161')) {
                    environment = 'dev2';
                } else if (this.contains(host, '3980483-sb1')) {
                    environment = 'staging';
                } else if (this.contains(host, '3980483-sb3')) {
                    environment = 'sb3';
                } else if (this.contains(host, '3980483-sb2')) {
                    environment = 'sb2';
                } else {
                    environment = 'production';
                }
            } else {
                environmentOverride = environmentOverride.toLowerCase();
                if (environmentOverride === 'dev3') {
                    environment = 'development';
                } else if (environmentOverride === 'dev2') {
                    environment = 'dev2';
                } else if (this.contains(environmentOverride, 'sb1')) {
                    environment = 'staging';
                } else if (environmentOverride === 'sb3') {
                    environment = 'sb3';
                } else if (environmentOverride === 'sb2') {
                    environment = 'sb2';
                } else {
                    environment = 'production';
                }
            }

            if (environment === 'development') {
                this.defaults.DEFAULT_ENVIRONMENT = 'Development';
                this.defaults.DEFAULT_SUBSIDIARY = '1';
                this.defaults.FLYWHEEL_SUBSIDIARY = '5';
                this.defaults.DEFAULT_LOCATION = '1';
                this.defaults.DEFAULT_DEPARTMENT = '43'; //Balance Sheet
                this.defaults.DEFAULT_CURRENCY = '1';
                this.defaults.DEFAULT_CURRENCY_LIST = new Map([
                    ['1', { INTERNAL_ID: '1', ISO_CODE: 'USD', NAME: 'USA', SYMBOL: '$' }],
                    ['2', { INTERNAL_ID: '2', ISO_CODE: 'GBP', NAME: 'British pound', SYMBOL: '£' }],
                    ['3', { INTERNAL_ID: '3', ISO_CODE: 'CAD', NAME: 'Canadian Dollar', SYMBOL: '$' }],
                    ['4', { INTERNAL_ID: '4', ISO_CODE: 'EUR', NAME: 'Euro', SYMBOL: '€' }],
                    ['USD', { INTERNAL_ID: '1', ISO_CODE: 'USD', NAME: 'USA', SYMBOL: '$' }],
                    ['GBP', { INTERNAL_ID: '2', ISO_CODE: 'GBP', NAME: 'British pound', SYMBOL: '£' }],
                    ['CAD', { INTERNAL_ID: '3', ISO_CODE: 'CAD', NAME: 'Canadian Dollar', SYMBOL: '$' }],
                    ['EUR', { INTERNAL_ID: '4', ISO_CODE: 'EUR', NAME: 'Euro', SYMBOL: '€' }]
                ]);
                this.defaults.DEFAULT_CURRENCY_STRING = 'USD';
                this.defaults.DEFAULT_BILLING_ACCOUNT_SCHEDULE = '1';
                this.defaults.DEFAULT_SUBSCRIPTION_INITIAL_TERM = '4';
                this.defaults.DEFAULT_BAD_DEBT_ACCOUNT_ID = '360';
                this.defaults.BAD_DEBT_DIRECT_POSTING_ITEM = '920';
                this.defaults.BAD_DEBT_ADJUSTMENT_ITEM = '265';
                this.defaults.DEFERRED_REVENUE_SHARED_PLANS_ITEM = '956';
                this.defaults.WIRE_TRANSFER_BANK_FEES_DIRECT_POSTING_ITEM = '934';
                this.defaults.CHARGEBACK_DIRECT_POSTING_ITEM = '935';
                this.defaults.VENDOR_EMPLOYEE.DEFAULT_SUBSCRIPTION_FREQUENCY = 'monthly';
                this.defaults.VENDOR_EMPLOYEE.DEFAULT_SUBSCRIPTION_FAMILY_PLAN_ID = '7';
                this.defaults.VENDOR_EMPLOYEE.DEFAULT_SUBSCRIPTION_PLAN_ID = '953';
                this.defaults.DEFAULT_CUSTOMER_PUB_SUB_TOPIC_URL =
                    'https://pubsub.googleapis.com/v1/projects/billing-systems/topics/netsuite-customers-dev:publish?access_token=';
                this.defaults.DEFAULT_SUBSCRIPTION_PUB_SUB_TOPIC_URL =
                    'https://pubsub.googleapis.com/v1/projects/wpe-entitlements-dev/topics/netsuite-subscriptions-dev:publish?access_token=';
                this.defaults.DEFAULT_CUSTOMER_MIGRATION_PUB_SUB_TOPIC_URL =
                    'https://pubsub.googleapis.com/v1/projects/wpe-entitlements-dev/topics/migrations-dev:publish?access_token=';
                this.defaults.DEFAULT_PUB_SUB_GOOGLE_TOKEN_RECORD_ID = 1;
                this.defaults.DEFAULT_CUSTOMER_CATEGORY_STANDARD_ID = 15;
                this.defaults.PRIMARY_CONTACT_ID = -10;
                this.defaults.BILLING_CONTACT_ID = 1;
                this.defaults.DEFAULT_MAX_DAYS_WITH_UNPAID_BALANCE = '16';
                this.defaults.DEFAULT_MAX_DAYS_BEFORE_MOVE_BAD_DEBT_TO_GL = '28';
                this.defaults.DEFAULT_COUPON_REVREC_RULE = '8';
                this.defaults.DEFAULT_CUSTOMER_CATEGORY_EMPLOYEE_ID = 12;
                this.defaults.DISCOUNTS.DISCOUNT_ITEM = '919';
                this.defaults.GL_ACCOUNTS.UNDEPOSITED_FUNDS = '5';
                this.defaults.GL_ACCOUNTS.AR_ACCOUNT = '149'; // AR Account Stripe
                this.defaults.GL_ACCOUNTS.AR_ACCOUNT_JPMC = '695';
                this.defaults.GL_ACCOUNTS.DEFERRED_REVENUE_COUPONS = '575';
                this.defaults.GL_ACCOUNTS.REVENUE_COUPONS = '571';
                this.defaults.GL_ACCOUNTS.CASH_SQUARE_1_CHECKING = '138';
                this.defaults.GL_ACCOUNTS.CASH_JPMC_OPERATING_ACCOUNT = '576';
                // this.defaults.SHORT_TERM_TAX_LIABILITY = '';
                // this.defaults.TAXES_SALES_USE_TAX = '';
                // this.defaults.GL_ACCOUNTS.CASH_JPMC_FLYWHEEL_OPERATING_ACCOUNT = '';
                this.defaults.PAYMENT_SOURCE_STRIPE = 'Stripe';
                this.defaults.PAYMENT_SOURCE_CYBERSOURCE = 'Cybersource';
                this.defaults.PAYMENT_INSTRUMENT_TOKEN_METHOD_ID = '9';
                this.defaults.PAYMENT_INSTRUMENT_TOKEN_FAMILY_ID = '1';
                this.defaults.PAYMENT_INSTRUMENT_STRIPE_PAYMENT_CARD_TOKEN_METHOD_ID = '111'; // Payment Card Token
                this.defaults.PAYMENT_INSTRUMENT_STRIPE_DUMMY_GATEWAY_TOKEN_FAMILY_ID = '12'; // Dummy Gateway
                this.defaults.DEFAULT_CUSTOMER_TERM_ON_RECEIPT = '4';
                this.defaults.DEFAULT_CUSTOMER_TERM_ON_RECEIPT_3DS = '10';
                // this.defaults.DEFAULT_CUSTOMER_TERM_NET_30 = '';
                this.defaults.DEFAULT_CUSTOMER_AWS_TERM = '11'; //AWS
                this.defaults.GLOBAL_INGRESS_BETA_ITEM = '365467'; //global-ingress-beta
                this.SLACK_MESSAGE.ENABLE_NSDEV = false;
                this.SLACK_MESSAGE.ENABLE_NETSUITE_ADMINS = false;
                this.SLACK_MESSAGE.ENABLE_NETSUITE_ERRORS = false;
                this.SLACK_MESSAGE.ENABLE_MIGRATION_ERROR = false;
                this.defaults.COUNTRY_INVOICE_DATA = new Map([
                    [
                        'AT',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Austria',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'BE',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Belgium',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'AU',
                        {
                            VAT_TAX_ID: 'ARN ID #: 300009029957',
                            COUNTRY_NAME: 'Australia',
                            COUNTRY_CURRENCY_CODE: 'AUD',
                            COUNTRY_CURRENCY_SYMBOL: 'A$',
                            VAT_TAX_ID_TYPE_NAME: 'ARN ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'GST',
                            INVOICE_DOCUMENT_NAME: 'TAX INVOICE',
                            REGION: 'APAC'
                        }
                    ],
                    [
                        'BG',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Bulgaria',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'HR',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Croatia',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'CY',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Cyprus',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'CZ',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Czech Republic',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'DK',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Denmark',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'EE',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Estonia',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'FI',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Finland',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'FR',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'France',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'DE',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Germany',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'GR',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Greece',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'HU',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Hungary',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'IE',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Ireland',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'IT',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Italy',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'LV',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Latvia',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'LT',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Lithuania',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'LU',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Luxembourg',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'MT',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Malta',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'NL',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Netherlands',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'PL',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Poland',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'RO',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Romania',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'SK',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Slovakia',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'SI',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Slovenia',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'ES',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Spain',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'SE',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Sweden',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'PT',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Portugal',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'GB',
                        {
                            VAT_TAX_ID: 'VAT ID #: 372577175',
                            COUNTRY_NAME: 'United Kingdom',
                            COUNTRY_CURRENCY_CODE: 'GBP',
                            COUNTRY_CURRENCY_SYMBOL: '£',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'SK',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Slovakia',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'SG',
                        {
                            VAT_TAX_ID: 'GST Reg No ID #: M90373124E',
                            COUNTRY_NAME: 'Singapore',
                            COUNTRY_CURRENCY_CODE: 'SGD',
                            COUNTRY_CURRENCY_SYMBOL: 'S$',
                            VAT_TAX_ID_TYPE_NAME: 'GST Reg No ID # :',
                            COUNTRY_TAX_LINE_ITEM: 'GST',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'APAC'
                        }
                    ],
                    [
                        'US',
                        {
                            VAT_TAX_ID: 'Tax ID #: 27-3155665',
                            COUNTRY_NAME: 'United States',
                            COUNTRY_CURRENCY_CODE: 'USD',
                            COUNTRY_CURRENCY_SYMBOL: '$',
                            VAT_TAX_ID_TYPE_NAME: 'Tax ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'Sales Tax',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'NA'
                        }
                    ],
                    [
                        'IN',
                        {
                            VAT_TAX_ID: 'GSTIN #: 9921USA29001OSS',
                            COUNTRY_NAME: 'India',
                            COUNTRY_CURRENCY_CODE: 'INR',
                            COUNTRY_CURRENCY_SYMBOL: '₹',
                            VAT_TAX_ID_TYPE_NAME: 'GSTIN #:',
                            COUNTRY_TAX_LINE_ITEM: 'IGST',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'APAC'
                        }
                    ],
                    [
                        'ZA',
                        {
                            VAT_TAX_ID: 'VAT ID #: 4440284588',
                            COUNTRY_NAME: 'South Africa',
                            COUNTRY_CURRENCY_CODE: 'ZAR',
                            COUNTRY_CURRENCY_SYMBOL: 'R',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'NO',
                        {
                            VAT_TAX_ID: 'VAT ID #: 2045656',
                            COUNTRY_NAME: 'Norway',
                            COUNTRY_CURRENCY_CODE: 'NOK',
                            COUNTRY_CURRENCY_SYMBOL: 'kr',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'CA',
                        {
                            VAT_TAX_ID: 'Tax ID #: 27-3155665',
                            COUNTRY_NAME: 'Canada',
                            COUNTRY_CURRENCY_CODE: 'USD',
                            COUNTRY_CURRENCY_SYMBOL: '$',
                            VAT_TAX_ID_TYPE_NAME: 'Tax ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'Sales Tax',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'NA'
                        }
                    ],
                    [
                        'RU',
                        {
                            VAT_TAX_ID: 'Tax ID #: 27-3155665',
                            COUNTRY_NAME: 'Canada',
                            COUNTRY_CURRENCY_CODE: 'USD',
                            COUNTRY_CURRENCY_SYMBOL: '$',
                            VAT_TAX_ID_TYPE_NAME: 'Tax ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'Sales Tax',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ]
                ]);
                this.defaults.VENDOR_CATEGORY_EMPLOYEE = '5';
                this.defaults.VENDOR_CATEGORY_CONTRACTOR = '49';
                this.defaults.VENDOR_CATEGORY_CONTINGENT_WORKER = '50';
                this.defaults.PAY_INVOICE_DEPLOYMENT_ID = 3203;
                this.defaults.SEND_CUSTOMER_EMAIL_ON_PAYMENT_FAILURE = true;
                this.defaults.PAYMENT_DAYS_TO_RETRY = [2, 4, 6, 8, 10, 12, 14];
                this.defaults.BILLING_EMAIL = 'https://signup-billing-form-staging.herokuapp.com/?sales_order=';
                this.defaults.SIGNUP_LINK = 'https://dotcomfeature.wpengine.com/plans/';
                this.defaults.WPE_PROMOTION_DETAIL_RECTYPE = '931';
                this.defaults.WORKDAY_RESTLET_USER = '27088766';
                this.defaults.HOST_KEY_TOOL_URL = 'https://ursuscode.com/tools/sshkeyscan.php?url=';
                this.defaults.BUI_ACCOUNT_LINK = 'https://my.wpengine.com/admin/billing/accounts/';
                this.defaults.STRIPE_URL = 'https://api.stripe.com/v1/payouts?status=paid&created%5Bgt%5D=';
                this.defaults.STRIPE_BALANCE_TRANSACTION_URL =
                    'https://api.stripe.com/v1/balance_transactions?limit=100&payout=';
                this.defaults.STRIPE_CHARGES_URL = 'https://api.stripe.com/v1/charges/';
                this.defaults.STRIPE_REFUNDS_URL = 'https://api.stripe.com/v1/refunds/';
                this.defaults.STRIPE_REFUNDS_CHARGE_URL = 'https://api.stripe.com/v1/refunds?charge=';
                this.defaults.STRIPE_DISPUTE_CHARGES_URL = 'https://api.stripe.com/v1/disputes?charge=';
                this.defaults.STRIPE_DISPUTE_URL = 'https://api.stripe.com/v1/disputes/';
                this.defaults.STRIPE_CUSTOMERS_URL = 'https://api.stripe.com/v1/customers/';
                this.defaults.STRIPE_PAYMENT_INTENTS_URL = 'https://api.stripe.com/v1/payment_intents';
                this.defaults.STRIPE_CONFIRM_PAYMENT_INTENTS_URL =
                    'https://api.stripe.com/v1/payment_intents/${paymentIntentId}/confirm';
                this.defaults.STRIPE_CREATE_CUSTOMER_URL = 'https://api.stripe.com/v1/customers';
                this.defaults.STRIPE_CREATE_PAYMENT_METHOD_URL = 'https://api.stripe.com/v1/payment_methods';
                this.defaults.DATA_CENTER_NAME = 'us-central1';
                this.departments.SALES = '18';
                this.departments.FINANCE_AND_ACCOUNTING = '4';
                this.subscriptionTerms.ONE_WEEK = '3';
                this.subscriptionTerms.SEVEN_DAYS = '1';
                this.subscriptionTerms.CUSTOM_TERM = '-102';
                this.subscriptionTerms.EVERGREEN_TERM = '-101';
                this.subscriptionTerms.EVERGREEN_YEARLY = '2';
                this.subscriptionTerms.MONTHLY = '4';
                this.communications.SEND_SUBSCRIPTION_COMMUNICATION_TO_SALES_MGR = 'T'; // * BV * 03-16-2021 * BIZSYS-470
                this.communications.EMAIL_DAYS_BEFORE_SUBSCRIPTION_EXPIRATION_REMINDER = '7';
                this.communications.WPE_CUSTOMER_INVOICE_EMAIL_TEMPLATE_ID = '2';
                this.communications.WPE_CUSTOMER_INVOICE_EMAIL_AUTHOR_ID = '2863';
                this.communications.WPE_CASH_APPLICATION_SUMMARY_EMAIL_RECIPIENTS = []; // Employee internal ids who will receive this message
                this.communications.WPE_CUSTOMER_SALES_ORDER_EMAIL_TEMPLATE_ID = '102';
                this.communications.WPE_CUSTOMER_FAILED_PAYMENT_TEMPLATE_ID = '103';
                this.communications.WPE_CUSTOMER_FAILED_SIGNUP_PAYMENT_TEMPLATE_ID = '104';
                this.communications.GENERIC_AUTH_CUSTOMER_ERROR_MESSAGE =
                    'We experienced a technical issue charging your card. ' +
                    'This does not mean your card was declined. Please attempt your transaction again.';

                this.communications.WPE_CUSTOMER_MISSING_PAYMENT_INSTRUMENT_TEMPLATE_ID = '105';

                this.communications.GENERIC_CUSTOMER_PAYMENT_FAILED_MESSAGE =
                    'We were unable to process your payment. Please reach out to our billing department so they can help with resolution.';
                this.PAYMENT_PROCESSOR_AUTHENTICATION_ERRORS = [];

                this.employees.BSG = '935797'; // * BV * 03-16-2021 * BIZSYS-470
                this.o2c.DAYS_BEFORE_SPECIAL_PROJECT_EXPIRES = 1;
                this.o2c.CONTACT_EMAIL = 'order-entry@wpengine.com'; // Email address from NSDEV-1866
                this.planTypes.UPGRADE = 2;
                this.planTypes.DOWNGRADE = 3;
                this.employeeIds.JASON = '1640';
                this.employeeIds.DAVID = '1022366';
                this.employeeIds.BLAKE = '2863';
                this.employeeIds.VLAD = ''; // Vlad Kononiaka';
                this.JPMC.CHARGEBACKS = '2338';
                this.JPMC.CHECKS = '2339';
                this.JPMC.PROCESSED_CHARGEBACKS = '2343';
                this.JPMC.PROCESSED_CHECKS = '2344';
                this.JPMC.PROCESSED_WIRES = '2345';
                this.JPMC.WIRES = '2341';
                this.JPMC.EXCEPTIONREPORTS = '2342';
                this.SHARE_A_SALE.MERCHANT_ID = '';
                this.SHARE_A_SALE.TOKEN = '';
                this.SHARE_A_SALE.SECRET = '';
                this.SHARE_A_SALE.VERSION = '';
                this.SHARE_A_SALE.BASE_URL = '';
                this.SHARE_A_SALE.SPECIAL_ARRANGEMENTS = [
                    { id: '593138', rate: '200' }, // Nick Reese
                    { id: '164203', rate: '200' }, // Lee Chow Chung
                    { id: '589286', rate: '200' }, // Brian Kraft
                    { id: '422250', rate: '250' }
                ]; // Sayed (wpbeginner)
                this.SHARE_A_SALE.AFFILIATE_COMMISION_DAYS = 60;
                this.CONTACT_ROLE.PRIMARY_ID = -10;
                this.CONTACT_ROLE.BILLING_ID = 1;
                this.CONTACT_ROLE.PAYMENT_INSTRUMENT_ID = 2;
                // this.CLASSIC_REVREC.SERVICE_ITEM_FOR_ACCOUNTING = '';
                this.CUSTOMER_STATUS.CLOSED_WON = '13';
                this.CUSTOMER_STATUS.LOST_CUSTOMER = '16';
                this.CUSTOMER_STATUS.RENEWAL = '15';
                this.CHARGEBACK_STATES.CREATED = '1';
                this.CHARGEBACK_STATES.EVIDENCE_SUBMITTED = '2';
                this.CHARGEBACK_STATES.NEEDS_MORE_INFORMATION = '3';
                this.CHARGEBACK_STATES.WON = '4';
                this.CHARGEBACK_STATES.LOST = '5';
                this.CHARGEBACK_STATES.CLOSED = '6';
                this.CHARGE_STATUS.ONETIME = '';
                this.CHARGE_STATUS.RECURRING = '2';
                this.CHARGE_STATUS.USAGE = '';
                this.TAX_AGENCY.AVALARA = '1421'; // AVALARA
                this.TAX_CODES.AVATAX = '839';
                this.TAX_CODES.AVATAX_CAN = ''; //TAX Group Avatax - Can
                this.TAX_CODES.NONTAXABLE = '-7'; //TAX Non-Taxable
                this.TAX_CODES.UNDEF_CAN = '';
                this.JPMC_SFTP.HOST_KEY = '';
                this.JPMC_SFTP.URL = '';
                this.JPMC_SFTP.NETSUITE_KEY_ID = '';
                this.JPMC_SFTP.DOWNLOADED_FILE_FOLDER = '2973'; // JPMC_SFTP.DOWNLOADED_FILE_FOLDER
                this.JPMC_SFTP.CSV_FILE_FOLDER = '2974'; // JPMC_SFTP.CSV
                this.JPMC_SFTP.CSV_PROCESSED_FILE_FOLDER = '2975'; // JPMC_SFTP.CSV.PROCESSED
                this.JPMC_SFTP.SFTP_USERNAME = ''; // SFTP Username
                this.JPMC_SFTP.SFTP_PASSWORD = '';
                this.JPMC_SFTP.PORT = 22;
                this.AMEX_SFTP.URL = 'fsgateway.americanexpress.com';
                this.AMEX_SFTP.DOWNLOADED_FILE_FOLDER = '20695039'; // AMEX_SFTP
                this.AMEX_SFTP.CSV_PROCESSED_FILE_FOLDER = '20695040'; // AMEX_SFTP.PROCESSED
                this.AMEX_SFTP.PORT = 22;
                this.CUSTOMER_CATEGORY.AGENCY = '';
                this.CUSTOMER_CATEGORY.AWS_MARKETPLACE = '';
                this.CUSTOMER_CATEGORY.EMPLOYEE = '3';
                this.CUSTOMER_CATEGORY.ENTERPRISE_WHITE_GLOVE = '';
                this.CUSTOMER_CATEGORY.SMB = '';
                this.CUSTOMER_CATEGORY.STANDARD = '';
                this.FILE_CABINET.CONTACTS_UPLOAD_FOLDER_ID = '';
                this.FILE_CABINET.CONTACTS_PROCESSED_FOLDER_ID = '';
                this.FILE_CABINET.USER_DOCUMENTS_FOLDER = -20;
                this.FILE_CABINET.CUSTOMER_SUBSCRIPTION_PROFILES = '';
                this.UPGRADE_DOWNGRADE_HOLD_MUSIC.forTheLoveOfMoneyUrl =
                    'https://tstdrv1514176.app.netsuite.com/core/media/media.nl?id=48285&c=TSTDRV1514176&h=09G8mw7bdb5E_vn7AWm6KRY_IoH95LNFBAQ1lTFNXQIfhhJ4&_xt=.mp3';
                this.UPGRADE_DOWNGRADE_HOLD_MUSIC.iNeedADollarUrl =
                    'https://tstdrv1514176.app.netsuite.com/core/media/media.nl?id=48282&c=TSTDRV1514176&h=QvbDkKw7BkF8LFYHxHjLc5BgsHFtl5qJu0fEVfK38dptgDsE&_xt=.mp3';
                this.UPGRADE_DOWNGRADE_HOLD_MUSIC.moneyUrl =
                    'https://tstdrv1514176.app.netsuite.com/core/media/media.nl?id=48284&c=TSTDRV1514176&h=ip8YZKfJqtbfwN6n1sDQ9yE_6yHN9wszHFKGXsq1rrBx7VwE&_xt=.mp3';
                this.RECURRENCE.MONTHLY = '1';
                this.RECURRENCE.ANNUALLY = '2';
                //this.RECURRENCE.QUARTERLY = '';
                this.TAX_GROUPS.CA_PST_BC = '';
                this.TAX_GROUPS.CA_PST_SK = '';
                this.TAX_GROUPS.UNDEF_CAN = '';
                this.NSDEV_GROUP = '1051193';
                this.SALES_ORDER_DISCOUNT_DESCRIPTION_ITEM = '1749';
                this.FILE_CABINET.WORKDAY_FOLDER_ID = '3084';
                this.ADD_ON_PRICE_RECURRENCE.MONTHLY = '1';
                this.ADD_ON_PRICE_RECURRENCE.YEARLY = '';
                this.ADD_ON_PRICE_RECURRENCE.ANNUALLY = '2';
                this.ADD_ON_PRICE_RECURRENCE.QUARTERLY = '';
                this.JE_APPROVER.CHARGEBACKS = 29452103; // Jennifer Foster  22656107; // Rachel LaVelle
                this.PRICEBOOK_REGION_BASE = '';
                this.PRICEBOOK_REGION_GER = '';
                this.ATE_INTEGRATION_AGENCY_ID_URL = '';
                this.ATE_INTEGRATION_AGENCY_ID_TOKEN = '';
                this.GOOD_FAITH_CREDITS.GOOD_FAITH_CREDIT_BILLING = '288';
                this.GOOD_FAITH_CREDITS.GOOD_FAITH_CREDIT_BILLING_FOREIGN = '3087';
                this.PROMOTION_STATUS.ACTIVE = '1';
                this.PROMOTION_STATUS.INACTIVE = '2';
                this.PROMOTION_STATUS.EXPIRED = '3';
                this.SUBSCRIPTION_PLAN.SERVER_TYPE_SHARED = '';
                this.SUBSCRIPTION_PLAN.SERVER_TYPE_DEDICATED = '';
                this.PAYMENT_OPTIONS.CASH = '1';
                this.PAYMENT_OPTIONS.CHECK = '2';
                this.PAYMENT_OPTIONS.WIRE_TRANSFER = '7';
                this.CHANGE_ORDER_REASON.NEW_SUBSCRIPTION = '1';
                this.CHANGE_ORDER_REASON.UPGRADED_SUBSCRIPTION = '2';
                this.CHANGE_ORDER_REASON.DOWNGRADED_SUBSCRIPTION = '3';
                this.CHANGE_ORDER_REASON.PROJECT_START = '6';
                this.CHANGE_ORDER_REASON.PROJECT_END = '7';
                this.CHANGE_ORDER_REASON.UNPAID = '8';
                this.CHANGE_ORDER_REASON.BAD_DEBT = '9';
                this.CHANGE_ORDER_REASON.BAD_DEBT_PAID = '10';
                this.CHANGE_ORDER_REASON.ADD_ON_MODIFICATION = '11';
                this.CHANGE_ORDER_REASON.CUSTOMER_TERMINATION = '';
                this.MIGRATION_UPDATE_URL = '';
                this.MIGRATION_UPDATE_EMAIL_TEMPLATE = '';
                this.MIGRATION_PROMOTION_TEMPLATE = '';
                this.PAYMENT_METHODS.STRIPE = 11; // Stripe
                this.PAYMENT_METHODS.CASH = 1; // Cash
                this.PAYMENT_METHODS.CHECK = 2; // Check
                this.PAYMENT_METHODS.WIRE_TRANSFER = 7; // Wire Transfer
                this.PAYMENT_OPTIONS.STRIPE = 1385627; // Dummy Gateway

                this.DUMMY_ITEM_FOR_CLOSING_SALES_ORDER = '';
            } else if (environment === 'staging') {
                this.defaults.DEFAULT_ENVIRONMENT = 'Staging';
                this.defaults.DEFAULT_SUBSIDIARY = '1'; // WPE
                this.defaults.FLYWHEEL_SUBSIDIARY = '9'; // Flywheel
                this.defaults.DEFAULT_LOCATION = '1'; // Austin, TX - Downtonw
                this.defaults.DEFAULT_DEPARTMENT = '44'; // 9999 Balance Sheet
                this.defaults.DEFAULT_CURRENCY = '1'; // USD
                this.defaults.DEFAULT_CURRENCY_LIST = new Map([
                    ['1', { INTERNAL_ID: '1', ISO_CODE: 'USD', NAME: 'USA', SYMBOL: '$' }],
                    ['2', { INTERNAL_ID: '2', ISO_CODE: 'GBP', NAME: 'British pound', SYMBOL: '£' }],
                    ['3', { INTERNAL_ID: '3', ISO_CODE: 'CAD', NAME: 'Canadian Dollar', SYMBOL: '$' }],
                    ['4', { INTERNAL_ID: '4', ISO_CODE: 'EUR', NAME: 'Euro', SYMBOL: '€' }],
                    ['5', { INTERNAL_ID: '5', ISO_CODE: 'SEK', NAME: 'Swedish Krona', SYMBOL: 'kr' }],
                    ['6', { INTERNAL_ID: '6', ISO_CODE: 'AUD', NAME: 'Australian Dollar', SYMBOL: '$' }],
                    ['7', { INTERNAL_ID: '7', ISO_CODE: 'ZAR', NAME: 'South African Rand', SYMBOL: '' }],
                    ['8', { INTERNAL_ID: '8', ISO_CODE: 'PLN', NAME: 'Polish zloty', SYMBOL: '' }],
                    ['9', { INTERNAL_ID: '9', ISO_CODE: 'SGD', NAME: 'Singapore', SYMBOL: 'S$' }],
                    ['10', { INTERNAL_ID: '10', ISO_CODE: 'NOK', NAME: 'Norwegian Krone', SYMBOL: 'kr' }],
                    ['11', { INTERNAL_ID: '11', ISO_CODE: 'INR', NAME: 'Indian Rupee', SYMBOL: '' }],
                    ['USD', { INTERNAL_ID: '1', ISO_CODE: 'USD', NAME: 'USA', SYMBOL: '$' }],
                    ['GBP', { INTERNAL_ID: '2', ISO_CODE: 'GBP', NAME: 'British pound', SYMBOL: '£' }],
                    ['CAD', { INTERNAL_ID: '3', ISO_CODE: 'CAD', NAME: 'Canadian Dollar', SYMBOL: '$' }],
                    ['EUR', { INTERNAL_ID: '4', ISO_CODE: 'EUR', NAME: 'Euro', SYMBOL: '€' }],
                    ['SEK', { INTERNAL_ID: '5', ISO_CODE: 'SEK', NAME: 'Swedish Krona', SYMBOL: 'kr' }],
                    ['AUD', { INTERNAL_ID: '6', ISO_CODE: 'AUD', NAME: 'Australian Dollar', SYMBOL: '$' }],
                    ['ZAR', { INTERNAL_ID: '7', ISO_CODE: 'ZAR', NAME: 'South African Rand', SYMBOL: 'R' }],
                    ['PLN', { INTERNAL_ID: '8', ISO_CODE: 'PLN', NAME: 'Polish zloty', SYMBOL: '' }],
                    ['SGD', { INTERNAL_ID: '9', ISO_CODE: 'SGD', NAME: 'Singapore', SYMBOL: 'S$' }],
                    ['NOK', { INTERNAL_ID: '10', ISO_CODE: 'NOK', NAME: 'Norwegian Krone', SYMBOL: 'kr' }],
                    ['INR', { INTERNAL_ID: '11', ISO_CODE: 'INR', NAME: 'Indian Rupee', SYMBOL: 'R' }]
                ]);
                this.defaults.DEFAULT_CURRENCY_STRING = 'USD';
                this.defaults.DEFAULT_BILLING_ACCOUNT_SCHEDULE = '1'; // Monthly Anniversary Bill Date
                this.defaults.DEFAULT_SUBSCRIPTION_INITIAL_TERM = '1'; // Monthly
                this.defaults.DEFAULT_BAD_DEBT_ACCOUNT_ID = '479'; // EXPENSES : OTHER CHARGES : Bad Debt
                this.defaults.BAD_DEBT_DIRECT_POSTING_ITEM = '655878'; //Bad-Debt-Direct-Posting
                this.defaults.BAD_DEBT_ADJUSTMENT_ITEM = '5033';
                this.defaults.DEFERRED_REVENUE_SHARED_PLANS_ITEM = '655979'; //Deferred-Revenue-Shared-Plans
                this.defaults.WIRE_TRANSFER_BANK_FEES_DIRECT_POSTING_ITEM = '655877'; //Wire-Transfer-Fees-Direct-Posting
                this.defaults.CHARGEBACK_DIRECT_POSTING_ITEM = '655980'; // Chargeback-Direct-Posting
                this.defaults.VENDOR_EMPLOYEE.DEFAULT_SUBSCRIPTION_FREQUENCY = 'monthly';
                this.defaults.VENDOR_EMPLOYEE.DEFAULT_SUBSCRIPTION_FAMILY_PLAN_ID = '7'; // Employee Comp
                this.defaults.VENDOR_EMPLOYEE.DEFAULT_SUBSCRIPTION_PLAN_ID = '496578'; // Employee Comped
                this.defaults.DEFAULT_CUSTOMER_PUB_SUB_TOPIC_URL =
                    'https://pubsub.googleapis.com/v1/projects/billing-systems/topics/netsuite-customers-dev:publish?access_token=';
                this.defaults.DEFAULT_SUBSCRIPTION_PUB_SUB_TOPIC_URL =
                    'https://pubsub.googleapis.com/v1/projects/wpe-entitlements-dev/topics/netsuite-subscriptions-dev:publish?access_token=';
                this.defaults.DEFAULT_CUSTOMER_MIGRATION_PUB_SUB_TOPIC_URL =
                    'https://pubsub.googleapis.com/v1/projects/wpe-entitlements-dev/topics/migrations-dev:publish?access_token=';
                this.defaults.DEFAULT_PUB_SUB_GOOGLE_TOKEN_RECORD_ID = 1;
                this.defaults.DEFAULT_CUSTOMER_CATEGORY_STANDARD_ID = 6;
                this.defaults.PRIMARY_CONTACT_ID = -10; // Primary Contact
                this.defaults.BILLING_CONTACT_ID = 1; // Billing Contact
                this.defaults.DEFAULT_MAX_DAYS_WITH_UNPAID_BALANCE = '16';
                this.defaults.DEFAULT_MAX_DAYS_BEFORE_MOVE_BAD_DEBT_TO_GL = '28';
                // this.defaults.DEFAULT_COUPON_REVREC_RULE = '';
                this.defaults.DEFAULT_CUSTOMER_CATEGORY_EMPLOYEE_ID = 3; // Employee
                this.SLACK_MESSAGE.ENABLE_NSDEV = false;
                this.SLACK_MESSAGE.ENABLE_NETSUITE_ADMINS = false;
                this.SLACK_MESSAGE.ENABLE_NETSUITE_ERRORS = false;
                this.SLACK_MESSAGE.ENABLE_MIGRATION_ERROR = false;
                this.defaults.COUNTRY_INVOICE_DATA = new Map([
                    [
                        'AT',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Austria',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'BE',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Belgium',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'AU',
                        {
                            VAT_TAX_ID: 'ARN ID #: 300009029957',
                            COUNTRY_NAME: 'Australia',
                            COUNTRY_CURRENCY_CODE: 'AUD',
                            COUNTRY_CURRENCY_SYMBOL: 'A$',
                            VAT_TAX_ID_TYPE_NAME: 'ARN ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'GST',
                            INVOICE_DOCUMENT_NAME: 'TAX INVOICE',
                            REGION: 'APAC'
                        }
                    ],
                    [
                        'BG',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Bulgaria',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'HR',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Croatia',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'CY',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Cyprus',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'CZ',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Czech Republic',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'DK',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Denmark',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'EE',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Estonia',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'FI',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Finland',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'FR',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'France',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'DE',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Germany',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'GR',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Greece',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'HU',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Hungary',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'IE',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Ireland',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'IT',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Italy',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'LV',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Latvia',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'LT',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Lithuania',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'LU',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Luxembourg',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'MT',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Malta',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'NL',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Netherlands',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'PL',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Poland',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'RO',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Romania',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'SK',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Slovakia',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'SI',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Slovenia',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'ES',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Spain',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'SE',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Sweden',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'PT',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Portugal',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'GB',
                        {
                            VAT_TAX_ID: 'VAT ID #: 372577175',
                            COUNTRY_NAME: 'United Kingdom',
                            COUNTRY_CURRENCY_CODE: 'GBP',
                            COUNTRY_CURRENCY_SYMBOL: '£',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'SK',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Slovakia',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'SG',
                        {
                            VAT_TAX_ID: 'GST Reg No ID #: M90373124E',
                            COUNTRY_NAME: 'Singapore',
                            COUNTRY_CURRENCY_CODE: 'SGD',
                            COUNTRY_CURRENCY_SYMBOL: 'S$',
                            VAT_TAX_ID_TYPE_NAME: 'GST Reg No ID # :',
                            COUNTRY_TAX_LINE_ITEM: 'GST',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'APAC'
                        }
                    ],
                    [
                        'US',
                        {
                            VAT_TAX_ID: 'Tax ID #: 27-3155665',
                            COUNTRY_NAME: 'United States',
                            COUNTRY_CURRENCY_CODE: 'USD',
                            COUNTRY_CURRENCY_SYMBOL: '$',
                            VAT_TAX_ID_TYPE_NAME: 'Tax ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'Sales Tax',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'NA'
                        }
                    ],
                    [
                        'IN',
                        {
                            VAT_TAX_ID: 'GSTIN #: 9921USA29001OSS',
                            COUNTRY_NAME: 'India',
                            COUNTRY_CURRENCY_CODE: 'INR',
                            COUNTRY_CURRENCY_SYMBOL: '₹',
                            VAT_TAX_ID_TYPE_NAME: 'GSTIN #:',
                            COUNTRY_TAX_LINE_ITEM: 'IGST',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'APAC'
                        }
                    ],
                    [
                        'ZA',
                        {
                            VAT_TAX_ID: 'VAT ID #: 4440284588',
                            COUNTRY_NAME: 'South Africa',
                            COUNTRY_CURRENCY_CODE: 'ZAR',
                            COUNTRY_CURRENCY_SYMBOL: 'R',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'NO',
                        {
                            VAT_TAX_ID: 'VAT ID #: 2045656',
                            COUNTRY_NAME: 'Norway',
                            COUNTRY_CURRENCY_CODE: 'NOK',
                            COUNTRY_CURRENCY_SYMBOL: 'kr',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'CA',
                        {
                            VAT_TAX_ID: 'Tax ID #: 27-3155665',
                            COUNTRY_NAME: 'Canada',
                            COUNTRY_CURRENCY_CODE: 'USD',
                            COUNTRY_CURRENCY_SYMBOL: '$',
                            VAT_TAX_ID_TYPE_NAME: 'Tax ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'Sales Tax',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'NA'
                        }
                    ],
                    [
                        'RU',
                        {
                            VAT_TAX_ID: 'Tax ID #: 27-3155665',
                            COUNTRY_NAME: 'Canada',
                            COUNTRY_CURRENCY_CODE: 'USD',
                            COUNTRY_CURRENCY_SYMBOL: '$',
                            VAT_TAX_ID_TYPE_NAME: 'Tax ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'Sales Tax',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ]
                ]);
                this.defaults.VENDOR_CATEGORY_EMPLOYEE = '5'; // Employee
                this.defaults.VENDOR_CATEGORY_CONTRACTOR = '49'; // Contractor
                this.defaults.VENDOR_CATEGORY_CONTINGENT_WORKER = '50'; // Contingent Worker
                this.defaults.PAY_INVOICE_DEPLOYMENT_ID = 14559;
                // this.defaults.DISCOUNTS.DISCOUNT_ITEM = '653676'; // Discount Item For Accounting
                this.defaults.GL_ACCOUNTS.UNDEPOSITED_FUNDS = '116'; // Undeposited Funds
                this.defaults.GL_ACCOUNTS.AR_ACCOUNT = '338'; // Stripe
                this.defaults.GL_ACCOUNTS.AR_ACCOUNT_JPMC = '1985'; // JPMC
                this.defaults.GL_ACCOUNTS.DEFERRED_REVENUE_COUPONS = '1857'; // Deferred Revenue Coupons
                this.defaults.GL_ACCOUNTS.REVENUE_COUPONS = '1858'; // Revenue Coupons
                this.defaults.GL_ACCOUNTS.CASH_SQUARE_1_CHECKING = '334'; // Square 1 Checking
                this.defaults.GL_ACCOUNTS.CASH_JPMC_OPERATING_ACCOUNT = '1683'; // JPMC Operating Account
                this.defaults.GL_ACCOUNTS.CASH_JPMC_FLYWHEEL_OPERATING_ACCOUNT = '1856'; // JPMC FW Operating Account
                this.defaults.PAYMENT_SOURCE_STRIPE = 'Stripe';
                this.defaults.PAYMENT_SOURCE_CYBERSOURCE = 'Cybersource';
                this.defaults.PAYMENT_INSTRUMENT_TOKEN_METHOD_ID = '10'; // Payment Card Token
                this.defaults.PAYMENT_INSTRUMENT_TOKEN_FAMILY_ID = '1'; // Cybersource
                this.defaults.PAYMENT_INSTRUMENT_STRIPE_PAYMENT_CARD_TOKEN_METHOD_ID = '22';
                this.defaults.PAYMENT_INSTRUMENT_STRIPE_DUMMY_GATEWAY_TOKEN_FAMILY_ID = '12';
                this.defaults.DEFAULT_CUSTOMER_TERM_ON_RECEIPT = '4'; // ON Receipt
                this.defaults.DEFAULT_CUSTOMER_TERM_ON_RECEIPT_3DS = '12'; // On Receipt 3DS
                this.defaults.DEFAULT_CUSTOMER_TERM_NET_30 = '2';
                this.defaults.DEFAULT_CUSTOMER_AWS_TERM = '11'; //AWS
                this.defaults.GLOBAL_INGRESS_BETA_ITEM = '365467'; //global-ingress-beta
                this.defaults.SEND_CUSTOMER_EMAIL_ON_PAYMENT_FAILURE = true;
                this.defaults.PAYMENT_DAYS_TO_RETRY = [2, 4, 6, 8, 10, 12, 14];
                this.defaults.BILLING_EMAIL = 'https://signup-billing-form-staging.herokuapp.com/?sales_order=';
                this.defaults.SIGNUP_LINK = 'https://dotcomfeature.wpengine.com/plans/';
                this.defaults.WPE_PROMOTION_DETAIL_RECTYPE = '3290';
                this.defaults.WORKDAY_RESTLET_USER = '27088766';
                this.defaults.HOST_KEY_TOOL_URL = 'https://ursuscode.com/tools/sshkeyscan.php?url=';
                this.defaults.BUI_ACCOUNT_LINK = 'https://my.wpengine.com/admin/billing/accounts/';
                this.defaults.STRIPE_URL = 'https://api.stripe.com/v1/payouts?status=paid&created%5Bgt%5D=';
                this.defaults.STRIPE_BALANCE_TRANSACTION_URL =
                    'https://api.stripe.com/v1/balance_transactions?limit=100&payout=';
                this.defaults.STRIPE_CHARGES_URL = 'https://api.stripe.com/v1/charges/';
                this.defaults.STRIPE_REFUNDS_URL = 'https://api.stripe.com/v1/refunds/';
                this.defaults.STRIPE_REFUNDS_CHARGE_URL = 'https://api.stripe.com/v1/refunds?charge=';
                this.defaults.STRIPE_DISPUTE_CHARGES_URL = 'https://api.stripe.com/v1/disputes?charge=';
                this.defaults.STRIPE_DISPUTE_URL = 'https://api.stripe.com/v1/disputes/';
                this.defaults.STRIPE_CUSTOMERS_URL = 'https://api.stripe.com/v1/customers/';
                this.defaults.STRIPE_PAYMENT_INTENTS_URL = 'https://api.stripe.com/v1/payment_intents';
                this.defaults.STRIPE_CONFIRM_PAYMENT_INTENTS_URL =
                    'https://api.stripe.com/v1/payment_intents/${paymentIntentId}/confirm';
                this.defaults.STRIPE_CREATE_CUSTOMER_URL = 'https://api.stripe.com/v1/customers';
                this.defaults.STRIPE_CREATE_PAYMENT_METHOD_URL = 'https://api.stripe.com/v1/payment_methods';
                this.defaults.DATA_CENTER_NAME = 'us-central1';
                this.departments.SALES = '27'; // 3000 Sales
                this.departments.FINANCE_AND_ACCOUNTING = '2'; //1300 Accounting & Finance

                this.subscriptionTerms.ONE_WEEK = '3'; // (TODO: missing in Production)
                // this.subscriptionTerms.SEVEN_DAYS = ''; (TODO: missing in Production)
                this.subscriptionTerms.CUSTOM_TERM = '-102'; // Custom Term
                this.subscriptionTerms.EVERGREEN_TERM = '-101'; // evergreen Term
                this.subscriptionTerms.EVERGREEN_YEARLY = '2'; // Evergreen Yearly
                this.subscriptionTerms.MONTHLY = '1'; // Monthly
                this.communications.SEND_SUBSCRIPTION_COMMUNICATION_TO_SALES_MGR = 'F'; // (TODO)
                this.communications.EMAIL_DAYS_BEFORE_SUBSCRIPTION_EXPIRATION_REMINDER = '7'; // (TODO)
                this.communications.WPE_CUSTOMER_INVOICE_EMAIL_TEMPLATE_ID = '2';
                this.communications.WPE_CUSTOMER_INVOICE_EMAIL_AUTHOR_ID = '2450095';
                this.communications.WPE_CASH_APPLICATION_SUMMARY_EMAIL_RECIPIENTS = []; // Employee internal ids who will receive this message
                this.communications.WPE_CUSTOMER_SALES_ORDER_EMAIL_TEMPLATE_ID = '210';
                this.communications.WPE_CUSTOMER_FAILED_PAYMENT_TEMPLATE_ID = '212';
                this.communications.WPE_CUSTOMER_FAILED_SIGNUP_PAYMENT_TEMPLATE_ID = '211';
                this.communications.GENERIC_AUTH_CUSTOMER_ERROR_MESSAGE =
                    'We experienced a technical issue charging your card. ' +
                    'This does not mean your card was declined. Please attempt your transaction again.';
                this.communications.GENERIC_CUSTOMER_PAYMENT_FAILED_MESSAGE =
                    'We were unable to process your payment. Please reach out to our billing department so they can help with resolution.';
                this.PAYMENT_PROCESSOR_AUTHENTICATION_ERRORS = [];
                // this.employees.BSG = ''; (TODO: cant find this)
                this.communications.WPE_CUSTOMER_MISSING_PAYMENT_INSTRUMENT_TEMPLATE_ID = '215';
                this.o2c.DAYS_BEFORE_SPECIAL_PROJECT_EXPIRES = 1;
                this.o2c.CONTACT_EMAIL = 'order-entry@wpengine.com'; // Email address from NSDEV-1866
                this.planTypes.UPGRADE = 2; // Upgraded Subscription
                this.planTypes.DOWNGRADE = 3; // Downgrade Subscription
                this.employeeIds.JASON = '26106752'; // Jason Claxton
                this.employeeIds.DAVID = '29388888'; // David Papismedov
                this.employeeIds.BLAKE = '27270706'; // Blake Versiga
                this.employeeIds.VLAD = '31295172'; // Vlad Kononiaka';
                this.JPMC.CHARGEBACKS = '17641910'; // Chargebacks
                this.JPMC.CHECKS = '17641911'; // Checks
                this.JPMC.PROCESSED_CHARGEBACKS = '17641914'; // Processed Chargebacks
                this.JPMC.PROCESSED_CHECKS = '17641915'; // Processed Checks
                this.JPMC.PROCESSED_WIRES = '17641916'; // Processed Wires
                this.JPMC.WIRES = '17641912'; // Wires
                this.JPMC.EXCEPTIONREPORTS = '17641917'; // Exception Reports
                this.SHARE_A_SALE.MERCHANT_ID = '';
                this.SHARE_A_SALE.TOKEN = '';
                this.SHARE_A_SALE.SECRET = '';
                this.SHARE_A_SALE.VERSION = '';
                this.SHARE_A_SALE.BASE_URL = '';
                this.SHARE_A_SALE.SPECIAL_ARRANGEMENTS = [
                    { id: '593138', rate: '200' }, // Nick Reese
                    { id: '164203', rate: '200' }, // Lee Chow Chung
                    { id: '589286', rate: '200' }, // Brian Kraft
                    { id: '422250', rate: '250' } // Sayed (wpbeginner)
                ];
                this.SHARE_A_SALE.AFFILIATE_COMMISION_DAYS = 60;
                this.CONTACT_ROLE.PRIMARY_ID = -10; // Primary Contact
                this.CONTACT_ROLE.BILLING_ID = 1; // Billing Contact
                this.CONTACT_ROLE.PAYMENT_INSTRUMENT_ID = 2; // Payment Instrument Contact
                this.CLASSIC_REVREC.SERVICE_ITEM_FOR_ACCOUNTING = '656181'; //Service Item For Accounting

                this.CUSTOMER_STATUS.CLOSED_WON = '13'; // Customer-Closed Won
                this.CUSTOMER_STATUS.LOST_CUSTOMER = '16'; // Customer-Lost Customer
                this.CUSTOMER_STATUS.RENEWAL = '15'; // CUSTOMER-Renewal
                this.CHARGEBACK_STATES.CREATED = '1'; // created
                this.CHARGEBACK_STATES.EVIDENCE_SUBMITTED = '2'; // EVIDENCE_SUBMITTED
                this.CHARGEBACK_STATES.NEEDS_MORE_INFORMATION = '3'; // Need more information
                this.CHARGEBACK_STATES.WON = '4'; // Won
                this.CHARGEBACK_STATES.LOST = '5'; // Lost
                this.CHARGEBACK_STATES.CLOSED = '6'; // CLOSED
                this.CHARGE_STATUS.ONETIME = '1'; // ONETIME
                this.CHARGE_STATUS.RECURRING = '2'; // RECURRING
                this.CHARGE_STATUS.USAGE = '3'; // USAGE
                this.TAX_AGENCY.AVALARA = '29625538'; // AVALARA
                this.TAX_CODES.AVATAX = '652379'; // AVATAX
                this.TAX_CODES.AVATAX_CAN = ''; //TAX Group Avatax - Can
                this.TAX_CODES.NONTAXABLE = '-7'; //TAX Non-Taxable
                this.TAX_CODES.UNDEF_CAN = '';
                this.JPMC_SFTP.HOST_KEY = '';
                this.JPMC_SFTP.URL = '';
                this.JPMC_SFTP.NETSUITE_KEY_ID = '';
                this.JPMC_SFTP.DOWNLOADED_FILE_FOLDER = '20052851'; // JPMC_SFTP.DOWNLOADED_FILE_FOLDER
                this.JPMC_SFTP.CSV_FILE_FOLDER = '20271883'; // JPMC_SFTP.CSV
                this.JPMC_SFTP.CSV_PROCESSED_FILE_FOLDER = '20271884'; // JPMC_SFTP.CSV.PROCESSED
                this.JPMC_SFTP.SFTP_USERNAME = ''; // SFTP Username
                this.JPMC_SFTP.SFTP_PASSWORD = '';
                this.JPMC_SFTP.PORT = 22;
                this.AMEX_SFTP.URL = 'fsgateway.americanexpress.com';
                this.AMEX_SFTP.DOWNLOADED_FILE_FOLDER = '20695039'; // AMEX_SFTP
                this.AMEX_SFTP.CSV_PROCESSED_FILE_FOLDER = '20695040'; // AMEX_SFTP.PROCESSED
                this.AMEX_SFTP.PORT = 22;
                this.AMEX_SFTP.HOST_KEY = '';
                this.CUSTOMER_CATEGORY.AGENCY = '';
                this.CUSTOMER_CATEGORY.AWS_MARKETPLACE = '';
                this.CUSTOMER_CATEGORY.EMPLOYEE = '3';
                this.CUSTOMER_CATEGORY.ENTERPRISE_WHITE_GLOVE = '';
                this.CUSTOMER_CATEGORY.SMB = '';
                this.CUSTOMER_CATEGORY.STANDARD = '';
                this.FILE_CABINET.CONTACTS_UPLOAD_FOLDER_ID = '20453408';
                this.FILE_CABINET.CONTACTS_PROCESSED_FOLDER_ID = '20453409';
                this.FILE_CABINET.USER_DOCUMENTS_FOLDER = -20;
                this.FILE_CABINET.CUSTOMER_SUBSCRIPTION_PROFILES = 21717760;
                this.UPGRADE_DOWNGRADE_HOLD_MUSIC.forTheLoveOfMoneyUrl =
                    'https://3980483-sb1.app.netsuite.com/core/media/media.nl?id=21694168&c=3980483_SB1&h=oaAwjtp9VwiCr_5MOZFqXEhWFfgjUWYH3guG8VxaDLKhBHrg&_xt=.mp3';
                this.UPGRADE_DOWNGRADE_HOLD_MUSIC.iNeedADollarUrl =
                    'https://3980483-sb1.app.netsuite.com/core/media/media.nl?id=21694165&c=3980483_SB1&h=t3FIgHZOr0vQdv0ub78uzQQFur7NPlZQp0wXSp-JpggE25LB&_xt=.mp3';
                this.UPGRADE_DOWNGRADE_HOLD_MUSIC.moneyUrl =
                    'https://3980483-sb1.app.netsuite.com/core/media/media.nl?id=21694167&c=3980483_SB1&h=WPrO3sLCIud6qcOXgD4GQ0FPZjA23Dp9sY7tnOm37tTcSQjf&_xt=.mp3';
                this.RECURRENCE.MONTHLY = '1';
                this.RECURRENCE.ANNUALLY = '2';
                //this.RECURRENCE.QUARTERLY = '';
                this.TAX_GROUPS.CA_PST_BC = '';
                this.TAX_GROUPS.CA_PST_SK = '';
                this.TAX_GROUPS.UNDEF_CAN = '';
                this.NSDEV_GROUP = '31679468';
                this.SALES_ORDER_DISCOUNT_DESCRIPTION_ITEM = '782000';
                this.FILE_CABINET.WORKDAY_FOLDER_ID = '17636408';
                this.ADD_ON_PRICE_RECURRENCE.MONTHLY = '1';
                this.ADD_ON_PRICE_RECURRENCE.YEARLY = '2';
                this.ADD_ON_PRICE_RECURRENCE.ANNUALLY = '101';
                this.ADD_ON_PRICE_RECURRENCE.QUARTERLY = '102';
                this.JE_APPROVER.CHARGEBACKS = 29452103; // Jennifer Foster  22656107; // Rachel LaVelle
                this.ATE_INTEGRATION_AGENCY_ID_URL = ''; //https://wpe-one-agency-staging.wpesvc.net/api/v1/conversion/create';
                this.ATE_INTEGRATION_AGENCY_ID_TOKEN = '';
                this.PROMOTION_STATUS.ACTIVE = '1';
                this.PROMOTION_STATUS.INACTIVE = '2';
                this.PROMOTION_STATUS.EXPIRED = '3';
                this.PRICEBOOK_REGION_BASE = 1;
                this.PRICEBOOK_REGION_GER = 4;
                this.GOOD_FAITH_CREDITS.GOOD_FAITH_CREDIT_BILLING = '3139';
                this.GOOD_FAITH_CREDITS.GOOD_FAITH_CREDIT_BILLING_FOREIGN = '783625';
                this.SUBSCRIPTION_PLAN.SERVER_TYPE_SHARED = '1';
                this.SUBSCRIPTION_PLAN.SERVER_TYPE_DEDICATED = '2';
                this.PAYMENT_OPTIONS.CASH = '1';
                this.PAYMENT_OPTIONS.CHECK = '2';
                this.PAYMENT_OPTIONS.WIRE_TRANSFER = '4641205';
                this.CHANGE_ORDER_REASON.NEW_SUBSCRIPTION = '1';
                this.CHANGE_ORDER_REASON.UPGRADED_SUBSCRIPTION = '2';
                this.CHANGE_ORDER_REASON.DOWNGRADED_SUBSCRIPTION = '3';
                this.CHANGE_ORDER_REASON.PROJECT_START = '4';
                this.CHANGE_ORDER_REASON.PROJECT_END = '5';
                this.CHANGE_ORDER_REASON.UNPAID = '6';
                this.CHANGE_ORDER_REASON.BAD_DEBT = '7';
                this.CHANGE_ORDER_REASON.BAD_DEBT_PAID = '8';
                this.CHANGE_ORDER_REASON.ADD_ON_MODIFICATION = '16';
                this.CHANGE_ORDER_REASON.CUSTOMER_TERMINATION = '109';
                this.MIGRATION_UPDATE_URL = 'http://my.dev.wpesvc.net/manage?account_id=';
                this.MIGRATION_UPDATE_EMAIL_TEMPLATE = '';
                this.MIGRATION_PROMOTION_TEMPLATE = 55;
                this.PAYMENT_METHODS.STRIPE = 23;
                this.PAYMENT_METHODS.CASH = 1; // Cash
                this.PAYMENT_METHODS.CHECK = 2; // Check
                this.PAYMENT_METHODS.WIRE_TRANSFER = 7; // Wire Transfer
                this.PAYMENT_OPTIONS.STRIPE = 4892686;
                this.DUMMY_ITEM_FOR_CLOSING_SALES_ORDER = '804668';
            } else if (environment === 'dev2') {
                this.defaults.DEFAULT_ENVIRONMENT = 'DEV2';
                this.defaults.DEFAULT_SUBSIDIARY = '1';
                // this.defaults.FLYWHEEL_SUBSIDIARY = '';
                this.defaults.DEFAULT_LOCATION = '1';
                this.defaults.DEFAULT_DEPARTMENT = '43'; //Balance Sheet
                this.defaults.DEFAULT_CURRENCY = '1';
                this.defaults.DEFAULT_CURRENCY_LIST = new Map([
                    ['1', { INTERNAL_ID: '1', ISO_CODE: 'USD', NAME: 'USA', SYMBOL: '$' }],
                    ['2', { INTERNAL_ID: '2', ISO_CODE: 'GBP', NAME: 'British pound', SYMBOL: '£' }],
                    ['3', { INTERNAL_ID: '3', ISO_CODE: 'CAD', NAME: 'Canadian Dollar', SYMBOL: '$' }],
                    ['4', { INTERNAL_ID: '4', ISO_CODE: 'EUR', NAME: 'Euro', SYMBOL: '€' }],
                    ['5', { INTERNAL_ID: '5', ISO_CODE: 'AUD', NAME: 'Australian Dollar', SYMBOL: '$' }],
                    ['USD', { INTERNAL_ID: '1', ISO_CODE: 'USD', NAME: 'USA', SYMBOL: '$' }],
                    ['GBP', { INTERNAL_ID: '2', ISO_CODE: 'GBP', NAME: 'British pound', SYMBOL: '£' }],
                    ['CAD', { INTERNAL_ID: '3', ISO_CODE: 'CAD', NAME: 'Canadian Dollar', SYMBOL: '$' }],
                    ['EUR', { INTERNAL_ID: '4', ISO_CODE: 'EUR', NAME: 'Euro', SYMBOL: '€' }],
                    ['AUD', { INTERNAL_ID: '5', ISO_CODE: 'AUD', NAME: 'Australian Dollar', SYMBOL: '$' }]
                ]);
                this.defaults.DEFAULT_CURRENCY_STRING = 'USD';
                this.defaults.DEFAULT_BILLING_ACCOUNT_SCHEDULE = '1';
                // this.defaults.DEFAULT_SUBSCRIPTION_INITIAL_TERM = '';
                // this.defaults.DEFAULT_BAD_DEBT_ACCOUNT_ID = '';
                // this.defaults.BAD_DEBT_DIRECT_POSTING_ITEM = '';
                // this.defaults.BAD_DEBT_ADJUSTMENT_ITEM = ''
                // this.defaults.DEFERRED_REVENUE_SHARED_PLANS_ITEM = '';
                // this.defaults.WIRE_TRANSFER_BANK_FEES_DIRECT_POSTING_ITEM = '';
                // this.defaults.CHARGEBACK_DIRECT_POSTING_ITEM = '';
                // this.defaults.VENDOR_EMPLOYEE.DEFAULT_SUBSCRIPTION_FREQUENCY = '';
                // this.defaults.VENDOR_EMPLOYEE.DEFAULT_SUBSCRIPTION_FAMILY_PLAN_ID = '';
                // this.defaults.VENDOR_EMPLOYEE.DEFAULT_SUBSCRIPTION_PLAN_ID = '';
                this.defaults.DEFAULT_CUSTOMER_PUB_SUB_TOPIC_URL =
                    'https://pubsub.googleapis.com/v1/projects/billing-systems/topics/netsuite-customers-dev:publish?access_token=';
                this.defaults.DEFAULT_SUBSCRIPTION_PUB_SUB_TOPIC_URL =
                    'https://pubsub.googleapis.com/v1/projects/wpe-entitlements-dev/topics/netsuite-subscriptions-dev:publish?access_token=';
                this.defaults.DEFAULT_PUB_SUB_GOOGLE_TOKEN_RECORD_ID = 1;
                // this.defaults.DEFAULT_CUSTOMER_MIGRATION_PUB_SUB_TOPIC_URL =
                //     'https://pubsub.googleapis.com/v1/projects/wpe-entitlements-dev/topics/migrations-dev:publish?access_token=';
                // this.defaults.DEFAULT_CUSTOMER_CATEGORY_STANDARD_ID = ;
                this.defaults.PRIMARY_CONTACT_ID = -10;
                this.defaults.BILLING_CONTACT_ID = 1;
                // this.defaults.DEFAULT_MAX_DAYS_WITH_UNPAID_BALANCE = '';
                // this.defaults.DEFAULT_MAX_DAYS_BEFORE_MOVE_BAD_DEBT_TO_GL = '28';
                // this.defaults.DEFAULT_COUPON_REVREC_RULE = '';
                // this.defaults.DEFAULT_CUSTOMER_CATEGORY_EMPLOYEE_ID = ;
                this.defaults.SEND_CUSTOMER_EMAIL_ON_PAYMENT_FAILURE = true;
                this.SLACK_MESSAGE.ENABLE_NSDEV = false;
                this.SLACK_MESSAGE.ENABLE_NETSUITE_ADMINS = false;
                this.SLACK_MESSAGE.ENABLE_NETSUITE_ERRORS = false;
                this.SLACK_MESSAGE.ENABLE_MIGRATION_ERROR = false;
                this.defaults.COUNTRY_INVOICE_DATA = new Map([
                    [
                        'AT',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Austria',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'BE',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Belgium',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'AU',
                        {
                            VAT_TAX_ID: 'ARN ID #: 300009029957',
                            COUNTRY_NAME: 'Australia',
                            COUNTRY_CURRENCY_CODE: 'AUD',
                            COUNTRY_CURRENCY_SYMBOL: 'A$',
                            VAT_TAX_ID_TYPE_NAME: 'ARN ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'GST',
                            INVOICE_DOCUMENT_NAME: 'TAX INVOICE',
                            REGION: 'APAC'
                        }
                    ],
                    [
                        'BG',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Bulgaria',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'HR',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Croatia',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'CY',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Cyprus',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'CZ',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Czech Republic',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'DK',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Denmark',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'EE',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Estonia',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'FI',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Finland',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'FR',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'France',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'DE',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Germany',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'GR',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Greece',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'HU',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Hungary',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'IE',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Ireland',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'IT',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Italy',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'LV',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Latvia',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'LT',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Lithuania',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'LU',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Luxembourg',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'MT',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Malta',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'NL',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Netherlands',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'PL',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Poland',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'RO',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Romania',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'SK',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Slovakia',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'SI',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Slovenia',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'ES',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Spain',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'SE',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Sweden',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'PT',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Portugal',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'GB',
                        {
                            VAT_TAX_ID: 'VAT ID #: 372577175',
                            COUNTRY_NAME: 'United Kingdom',
                            COUNTRY_CURRENCY_CODE: 'GBP',
                            COUNTRY_CURRENCY_SYMBOL: '£',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'SK',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Slovakia',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'SG',
                        {
                            VAT_TAX_ID: 'GST Reg No ID #: M90373124E',
                            COUNTRY_NAME: 'Singapore',
                            COUNTRY_CURRENCY_CODE: 'SGD',
                            COUNTRY_CURRENCY_SYMBOL: 'S$',
                            VAT_TAX_ID_TYPE_NAME: 'GST Reg No ID # :',
                            COUNTRY_TAX_LINE_ITEM: 'GST',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'APAC'
                        }
                    ],
                    [
                        'US',
                        {
                            VAT_TAX_ID: 'Tax ID #: 27-3155665',
                            COUNTRY_NAME: 'United States',
                            COUNTRY_CURRENCY_CODE: 'USD',
                            COUNTRY_CURRENCY_SYMBOL: '$',
                            VAT_TAX_ID_TYPE_NAME: 'Tax ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'Sales Tax',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'NA'
                        }
                    ],
                    [
                        'IN',
                        {
                            VAT_TAX_ID: 'GSTIN #: 9921USA29001OSS',
                            COUNTRY_NAME: 'India',
                            COUNTRY_CURRENCY_CODE: 'INR',
                            COUNTRY_CURRENCY_SYMBOL: '₹',
                            VAT_TAX_ID_TYPE_NAME: 'GSTIN #:',
                            COUNTRY_TAX_LINE_ITEM: 'IGST',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'APAC'
                        }
                    ],
                    [
                        'ZA',
                        {
                            VAT_TAX_ID: 'VAT ID #: 4440284588',
                            COUNTRY_NAME: 'South Africa',
                            COUNTRY_CURRENCY_CODE: 'ZAR',
                            COUNTRY_CURRENCY_SYMBOL: 'R',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'NO',
                        {
                            VAT_TAX_ID: 'VAT ID #: 2045656',
                            COUNTRY_NAME: 'Norway',
                            COUNTRY_CURRENCY_CODE: 'NOK',
                            COUNTRY_CURRENCY_SYMBOL: 'kr',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'CA',
                        {
                            VAT_TAX_ID: 'Tax ID #: 27-3155665',
                            COUNTRY_NAME: 'Canada',
                            COUNTRY_CURRENCY_CODE: 'USD',
                            COUNTRY_CURRENCY_SYMBOL: '$',
                            VAT_TAX_ID_TYPE_NAME: 'Tax ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'Sales Tax',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'NA'
                        }
                    ],
                    [
                        'RU',
                        {
                            VAT_TAX_ID: 'Tax ID #: 27-3155665',
                            COUNTRY_NAME: 'Canada',
                            COUNTRY_CURRENCY_CODE: 'USD',
                            COUNTRY_CURRENCY_SYMBOL: '$',
                            VAT_TAX_ID_TYPE_NAME: 'Tax ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'Sales Tax',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ]
                ]);
                this.defaults.VENDOR_CATEGORY_EMPLOYEE = '5';
                this.defaults.VENDOR_CATEGORY_CONTRACTOR = '49';
                this.defaults.VENDOR_CATEGORY_CONTINGENT_WORKER = '50';
                this.defaults.PAY_INVOICE_DEPLOYMENT_ID = '';
                // this.defaults.DISCOUNTS.DISCOUNT_ITEM = '';
                // this.defaults.GL_ACCOUNTS.UNDEPOSITED_FUNDS = '';
                // this.defaults.GL_ACCOUNTS.AR_ACCOUNT = '';
                // this.defaults.GL_ACCOUNTS.AR_ACCOUNT_JPMC = '';
                // this.defaults.GL_ACCOUNTS.DEFERRED_REVENUE_COUPONS = '';
                // this.defaults.GL_ACCOUNTS.REVENUE_COUPONS = '';
                // this.defaults.GL_ACCOUNTS.CASH_SQUARE_1_CHECKING = '';
                // this.defaults.GL_ACCOUNTS.CASH_JPMC_OPERATING_ACCOUNT = '';
                // this.defaults.SHORT_TERM_TAX_LIABILITY = '';
                // this.defaults.TAXES_SALES_USE_TAX = '';
                // this.defaults.GL_ACCOUNTS.CASH_JPMC_FLYWHEEL_OPERATING_ACCOUNT = '';
                this.defaults.PAYMENT_SOURCE_STRIPE = 'Stripe';
                this.defaults.PAYMENT_SOURCE_CYBERSOURCE = 'Cybersource';
                this.defaults.PAYMENT_INSTRUMENT_TOKEN_METHOD_ID = '9';
                this.defaults.PAYMENT_INSTRUMENT_TOKEN_FAMILY_ID = '1';
                this.defaults.PAYMENT_INSTRUMENT_STRIPE_PAYMENT_CARD_TOKEN_METHOD_ID = '';
                this.defaults.PAYMENT_INSTRUMENT_STRIPE_DUMMY_GATEWAY_TOKEN_FAMILY_ID = '';
                // this.defaults.DEFAULT_CUSTOMER_TERM_ON_RECEIPT = '';
                this.defaults.DEFAULT_CUSTOMER_TERM_ON_RECEIPT_3DS = '12'; // On Receipt 3DS
                this.defaults.DEFAULT_CUSTOMER_AWS_TERM = ''; //AWS
                this.defaults.GLOBAL_INGRESS_BETA_ITEM = ''; //global-ingress-beta
                this.defaults.WORKDAY_RESTLET_USER = ''; //Workday Restlet User
                // this.defaults.BILLING_EMAIL = 'https://signup-billing-form-dev.herokuapp.com/?sales_order=';
                // this.defaults.SIGNUP_LINK = 'https://dotcomfeature.wpengine.com/plans/';
                // this.defaults.WPE_PROMOTION_DETAIL_RECTYPE = '';
                // this.defaults.DEFAULT_CUSTOMER_TERM_NET_30 = '';
                // this.departments.SALES = '';
                // this.departments.FINANCE_AND_ACCOUNTING = '';
                // this.subscriptionTerms.ONE_WEEK = '';
                // this.subscriptionTerms.SEVEN_DAYS = '';
                // this.defaults.PAYMENT_DAYS_TO_RETRY = [2, 4, 6, 8, 10, 12, 14];
                // this.defaults.HOST_KEY_TOOL_URL = 'https://ursuscode.com/tools/sshkeyscan.php?url=';
                // this.defaults.BUI_ACCOUNT_LINK = 'https://my.wpengine.com/admin/billing/accounts/';
                // this.defaults.STRIPE_URL = 'https://api.stripe.com/v1/payouts?status=paid&created%5Bgt%5D=';
                // this.defaults.STRIPE_BALANCE_TRANSACTION_URL =
                //     'https://api.stripe.com/v1/balance_transactions?limit=100&payout=';
                // this.defaults.STRIPE_CHARGES_URL = 'https://api.stripe.com/v1/charges/';
                // this.defaults.STRIPE_REFUNDS_URL = 'https://api.stripe.com/v1/refunds/';
                // this.defaults.STRIPE_REFUNDS_CHARGE_URL = 'https://api.stripe.com/v1/refunds?charge=';
                // this.defaults.STRIPE_DISPUTE_CHARGES_URL = 'https://api.stripe.com/v1/disputes?charge=';
                // this.defaults.STRIPE_DISPUTE_URL = 'https://api.stripe.com/v1/disputes/';
                // this.defaults.STRIPE_CUSTOMERS_URL = 'https://api.stripe.com/v1/customers/';
                // this.defaults.STRIPE_PAYMENT_INTENTS_URL = 'https://api.stripe.com/v1/payment_intents';
                // this.defaults.STRIPE_CONFIRM_PAYMENT_INTENTS_URL =
                //     'https://api.stripe.com/v1/payment_intents/${paymentIntentId}/confirm';
                this.defaults.STRIPE_CREATE_CUSTOMER_URL = 'https://api.stripe.com/v1/customers';
                this.defaults.STRIPE_CREATE_PAYMENT_METHOD_URL = 'https://api.stripe.com/v1/payment_methods';
                this.defaults.DATA_CENTER_NAME = 'us-central1';
                this.subscriptionTerms.CUSTOM_TERM = '-102';
                this.subscriptionTerms.EVERGREEN_TERM = '-101';
                this.subscriptionTerms.EVERGREEN_YEARLY = '2';
                this.subscriptionTerms.MONTHLY = '1';
                // this.communications.SEND_SUBSCRIPTION_COMMUNICATION_TO_SALES_MGR = '';
                this.communications.EMAIL_DAYS_BEFORE_SUBSCRIPTION_EXPIRATION_REMINDER = '7';
                // this.communications.WPE_CUSTOMER_INVOICE_EMAIL_TEMPLATE_ID = '';
                // this.communications.WPE_CUSTOMER_SALES_ORDER_EMAIL_TEMPLATE_ID = '';
                // this.communications.WPE_CUSTOMER_FAILED_PAYMENT_TEMPLATE_ID = '';
                // this.communications.WPE_CUSTOMER_FAILED_SIGNUP_PAYMENT_TEMPLATE_ID = '';
                // this.communications.WPE_CUSTOMER_INVOICE_EMAIL_AUTHOR_ID = '';
                this.communications.WPE_CASH_APPLICATION_SUMMARY_EMAIL_RECIPIENTS = []; // Employee internal ids who will receive this message
                this.communications.GENERIC_AUTH_CUSTOMER_ERROR_MESSAGE =
                    'We experienced a technical issue charging your card. ' +
                    'This does not mean your card was declined. Please attempt your transaction again.';

                this.communications.WPE_CUSTOMER_MISSING_PAYMENT_INSTRUMENT_TEMPLATE_ID = '';

                this.communications.GENERIC_CUSTOMER_PAYMENT_FAILED_MESSAGE =
                    'We were unable to process your payment. Please reach out to our billing department so they can help with resolution.';
                this.PAYMENT_PROCESSOR_AUTHENTICATION_ERRORS = [];

                // this.employees.BSG = ''
                // this.o2c.DAYS_BEFORE_SPECIAL_PROJECT_EXPIRES = ;
                this.o2c.CONTACT_EMAIL = 'order-entry@wpengine.com'; // Email address from NSDEV-1866
                this.planTypes.UPGRADE = 2;
                this.planTypes.DOWNGRADE = 3;
                this.employeeIds.JASON = '3632442';
                this.employeeIds.DAVID = '3917665';
                this.employeeIds.BLAKE = '3756843';
                this.employeeIds.VLAD = ''; // Vlad Kononiaka';
                // this.JPMC.CHARGEBACKS = '';
                // this.JPMC.CHECKS = '';
                // this.JPMC.PROCESSED_CHARGEBACKS = '';
                // this.JPMC.PROCESSED_CHECKS = '';
                // this.JPMC.PROCESSED_WIRES = '';
                // this.JPMC.WIRES = '';
                // this.JPMC.EXCEPTIONREPORTS = '';
                this.SHARE_A_SALE.MERCHANT_ID = '';
                this.SHARE_A_SALE.TOKEN = '';
                this.SHARE_A_SALE.SECRET = '';
                this.SHARE_A_SALE.VERSION = '';
                this.SHARE_A_SALE.BASE_URL = '';
                this.SHARE_A_SALE.SPECIAL_ARRANGEMENTS = [
                    { id: '593138', rate: '200' }, // Nick Reese
                    { id: '164203', rate: '200' }, // Lee Chow Chung
                    { id: '589286', rate: '200' }, // Brian Kraft
                    { id: '422250', rate: '250' }
                ]; // Sayed (wpbeginner)
                this.SHARE_A_SALE.AFFILIATE_COMMISION_DAYS = 60;
                this.CONTACT_ROLE.PRIMARY_ID = -10;
                this.CONTACT_ROLE.BILLING_ID = 1;
                this.CONTACT_ROLE.PAYMENT_INSTRUMENT_ID = 2;
                // this.CLASSIC_REVREC.SERVICE_ITEM_FOR_ACCOUNTING = '';
                this.CUSTOMER_STATUS.CLOSED_WON = '13';
                this.CUSTOMER_STATUS.LOST_CUSTOMER = '16';
                this.CUSTOMER_STATUS.RENEWAL = '15';
                this.CHARGEBACK_STATES.CREATED = '1';
                this.CHARGEBACK_STATES.EVIDENCE_SUBMITTED = '2';
                this.CHARGEBACK_STATES.NEEDS_MORE_INFORMATION = '3';
                this.CHARGEBACK_STATES.WON = '4';
                this.CHARGEBACK_STATES.LOST = '5';
                this.CHARGEBACK_STATES.CLOSED = '6';
                this.CHARGE_STATUS.ONETIME = '';
                this.CHARGE_STATUS.RECURRING = '2';
                this.CHARGE_STATUS.USAGE = '';
                this.TAX_AGENCY.AVALARA = '3908958'; // AVALARA
                this.TAX_CODES.AVATAX = '350260';
                this.TAX_CODES.AVATAX_CAN = ''; //TAX Group Avatax - Can
                this.TAX_CODES.NONTAXABLE = '-7'; //TAX Non-Taxable
                this.TAX_CODES.UNDEF_CAN = '';
                this.JPMC_SFTP.HOST_KEY = '';
                this.JPMC_SFTP.URL = '';
                this.JPMC_SFTP.NETSUITE_KEY_ID = '';
                this.JPMC_SFTP.DOWNLOADED_FILE_FOLDER = ''; // JPMC_SFTP.DOWNLOADED_FILE_FOLDER
                this.JPMC_SFTP.CSV_FILE_FOLDER = ''; // JPMC_SFTP.CSV
                this.JPMC_SFTP.CSV_PROCESSED_FILE_FOLDER = ''; // JPMC_SFTP.CSV.PROCESSED
                this.JPMC_SFTP.SFTP_USERNAME = ''; // SFTP Username
                this.JPMC_SFTP.SFTP_PASSWORD = '';
                this.JPMC_SFTP.PORT = 22;
                this.AMEX_SFTP.URL = 'fsgateway.americanexpress.com';
                this.AMEX_SFTP.DOWNLOADED_FILE_FOLDER = '20695039'; // AMEX_SFTP
                this.AMEX_SFTP.CSV_PROCESSED_FILE_FOLDER = '20695040'; // AMEX_SFTP.PROCESSED
                this.AMEX_SFTP.PORT = 22;
                this.CUSTOMER_CATEGORY.AGENCY = '';
                this.CUSTOMER_CATEGORY.AWS_MARKETPLACE = '';
                this.CUSTOMER_CATEGORY.EMPLOYEE = '3';
                this.CUSTOMER_CATEGORY.ENTERPRISE_WHITE_GLOVE = '';
                this.CUSTOMER_CATEGORY.SMB = '';
                this.CUSTOMER_CATEGORY.STANDARD = '';
                this.FILE_CABINET.CONTACTS_UPLOAD_FOLDER_ID = '';
                this.FILE_CABINET.CONTACTS_PROCESSED_FOLDER_ID = '';
                this.FILE_CABINET.USER_DOCUMENTS_FOLDER = -20;
                this.FILE_CABINET.CUSTOMER_SUBSCRIPTION_PROFILES = '';
                this.UPGRADE_DOWNGRADE_HOLD_MUSIC.forTheLoveOfMoneyUrl = '';
                this.UPGRADE_DOWNGRADE_HOLD_MUSIC.iNeedADollarUrl = '';
                this.UPGRADE_DOWNGRADE_HOLD_MUSIC.moneyUrl = '';
                this.RECURRENCE.MONTHLY = '1';
                this.RECURRENCE.ANNUALLY = '2';
                //this.RECURRENCE.QUARTERLY = '';
                this.TAX_GROUPS.CA_PST_BC = '';
                this.TAX_GROUPS.CA_PST_SK = '';
                this.TAX_GROUPS.UNDEF_CAN = '';
                this.NSDEV_GROUP = '';
                this.SALES_ORDER_DISCOUNT_DESCRIPTION_ITEM = '';
                this.ADD_ON_PRICE_RECURRENCE.MONTHLY = '';
                this.ADD_ON_PRICE_RECURRENCE.YEARLY = '';
                this.ADD_ON_PRICE_RECURRENCE.ANNUALLY = '';
                this.ADD_ON_PRICE_RECURRENCE.QUARTERLY = '';
                this.JE_APPROVER.CHARGEBACKS = 29452103; // Jennifer Foster  22656107; // Rachel LaVelle
                this.ATE_INTEGRATION_AGENCY_ID_URL = '';
                this.ATE_INTEGRATION_AGENCY_ID_TOKEN = '';
                this.GOOD_FAITH_CREDITS.GOOD_FAITH_CREDIT_BILLING = '';
                this.GOOD_FAITH_CREDITS.GOOD_FAITH_CREDIT_BILLING_FOREIGN = '';
                this.PRICEBOOK_REGION_BASE = '';
                this.PRICEBOOK_REGION_GER = '';
                this.PROMOTION_STATUS.ACTIVE = '1';
                this.PROMOTION_STATUS.INACTIVE = '2';
                this.PROMOTION_STATUS.EXPIRED = '3';
                this.SUBSCRIPTION_PLAN.SERVER_TYPE_SHARED = '';
                this.SUBSCRIPTION_PLAN.SERVER_TYPE_DEDICATED = '';
                this.PAYMENT_OPTIONS.CASH = '1';
                this.PAYMENT_OPTIONS.CHECK = '2';
                this.PAYMENT_OPTIONS.WIRE_TRANSFER = '7';
                this.CHANGE_ORDER_REASON.NEW_SUBSCRIPTION = '1';
                this.CHANGE_ORDER_REASON.UPGRADED_SUBSCRIPTION = '2';
                this.CHANGE_ORDER_REASON.DOWNGRADED_SUBSCRIPTION = '3';
                this.CHANGE_ORDER_REASON.PROJECT_START = '4';
                this.CHANGE_ORDER_REASON.PROJECT_END = '5';
                this.CHANGE_ORDER_REASON.UNPAID = '';
                this.CHANGE_ORDER_REASON.BAD_DEBT = '';
                this.CHANGE_ORDER_REASON.BAD_DEBT_PAID = '';
                this.CHANGE_ORDER_REASON.ADD_ON_MODIFICATION = '';
                this.CHANGE_ORDER_REASON.CUSTOMER_TERMINATION = '';
                this.MIGRATION_UPDATE_URL = '';
                this.MIGRATION_UPDATE_EMAIL_TEMPLATE = '';
                this.MIGRATION_PROMOTION_TEMPLATE = '';
                this.PAYMENT_METHODS.STRIPE = 0;
                this.PAYMENT_METHODS.CASH = 1; // Cash
                this.PAYMENT_METHODS.CHECK = 2; // Check
                this.PAYMENT_METHODS.WIRE_TRANSFER = 0; // Wire Transfer
                this.PAYMENT_OPTIONS.STRIPE = 0;
                this.DUMMY_ITEM_FOR_CLOSING_SALES_ORDER = '';
            } else if (environment === 'sb3') {
                this.defaults.DEFAULT_ENVIRONMENT = 'SB3';
                this.defaults.DEFAULT_SUBSIDIARY = '1'; // WPE
                this.defaults.FLYWHEEL_SUBSIDIARY = '9'; // Flywheel
                this.defaults.DEFAULT_LOCATION = '1'; // Austin, TX - Downtown
                this.defaults.DEFAULT_DEPARTMENT = '44'; // Balance Sheet
                this.defaults.DEFAULT_CURRENCY = '1'; // USA / USD
                this.defaults.DEFAULT_CURRENCY_LIST = new Map([
                    ['1', { INTERNAL_ID: '1', ISO_CODE: 'USD', NAME: 'USA', SYMBOL: '$', SUPPORTED_CURRENCY: true }],
                    [
                        '2',
                        {
                            INTERNAL_ID: '2',
                            ISO_CODE: 'GBP',
                            NAME: 'British pound',
                            SYMBOL: '£',
                            SUPPORTED_CURRENCY: true
                        }
                    ],
                    [
                        '3',
                        {
                            INTERNAL_ID: '3',
                            ISO_CODE: 'CAD',
                            NAME: 'Canadian Dollar',
                            SYMBOL: '$',
                            SUPPORTED_CURRENCY: true
                        }
                    ],
                    ['4', { INTERNAL_ID: '4', ISO_CODE: 'EUR', NAME: 'Euro', SYMBOL: '€', SUPPORTED_CURRENCY: true }],
                    [
                        '5',
                        {
                            INTERNAL_ID: '5',
                            ISO_CODE: 'SEK',
                            NAME: 'Swedish Krona',
                            SYMBOL: 'kr',
                            SUPPORTED_CURRENCY: false
                        }
                    ],
                    [
                        '6',
                        {
                            INTERNAL_ID: '6',
                            ISO_CODE: 'AUD',
                            NAME: 'Australian Dollar',
                            SYMBOL: '$',
                            SUPPORTED_CURRENCY: true
                        }
                    ],
                    [
                        '7',
                        {
                            INTERNAL_ID: '7',
                            ISO_CODE: 'ZAR',
                            NAME: 'South African Rand',
                            SYMBOL: '',
                            SUPPORTED_CURRENCY: false
                        }
                    ],
                    [
                        '8',
                        {
                            INTERNAL_ID: '8',
                            ISO_CODE: 'PLN',
                            NAME: 'Polish zloty',
                            SYMBOL: '',
                            SUPPORTED_CURRENCY: false
                        }
                    ],
                    [
                        '9',
                        {
                            INTERNAL_ID: '9',
                            ISO_CODE: 'SGD',
                            NAME: 'Singapore',
                            SYMBOL: 'S$',
                            SUPPORTED_CURRENCY: false
                        }
                    ],
                    [
                        '10',
                        {
                            INTERNAL_ID: '10',
                            ISO_CODE: 'NOK',
                            NAME: 'Norwegian Krone',
                            SYMBOL: 'kr',
                            SUPPORTED_CURRENCY: false
                        }
                    ],
                    [
                        '11',
                        {
                            INTERNAL_ID: '11',
                            ISO_CODE: 'INR',
                            NAME: 'Indian Rupee',
                            SYMBOL: '',
                            SUPPORTED_CURRENCY: false
                        }
                    ],
                    ['USD', { INTERNAL_ID: '1', ISO_CODE: 'USD', NAME: 'USA', SYMBOL: '$', SUPPORTED_CURRENCY: true }],
                    [
                        'GBP',
                        {
                            INTERNAL_ID: '2',
                            ISO_CODE: 'GBP',
                            NAME: 'British pound',
                            SYMBOL: '£',
                            SUPPORTED_CURRENCY: true
                        }
                    ],
                    [
                        'CAD',
                        {
                            INTERNAL_ID: '3',
                            ISO_CODE: 'CAD',
                            NAME: 'Canadian Dollar',
                            SYMBOL: '$',
                            SUPPORTED_CURRENCY: true
                        }
                    ],
                    ['EUR', { INTERNAL_ID: '4', ISO_CODE: 'EUR', NAME: 'Euro', SYMBOL: '€', SUPPORTED_CURRENCY: true }],
                    [
                        'SEK',
                        {
                            INTERNAL_ID: '5',
                            ISO_CODE: 'SEK',
                            NAME: 'Swedish Krona',
                            SYMBOL: 'kr',
                            SUPPORTED_CURRENCY: false
                        }
                    ],
                    [
                        'AUD',
                        {
                            INTERNAL_ID: '6',
                            ISO_CODE: 'AUD',
                            NAME: 'Australian Dollar',
                            SYMBOL: '$',
                            SUPPORTED_CURRENCY: true
                        }
                    ],
                    [
                        'ZAR',
                        {
                            INTERNAL_ID: '7',
                            ISO_CODE: 'ZAR',
                            NAME: 'South African Rand',
                            SYMBOL: 'R',
                            SUPPORTED_CURRENCY: false
                        }
                    ],
                    [
                        'PLN',
                        {
                            INTERNAL_ID: '8',
                            ISO_CODE: 'PLN',
                            NAME: 'Polish zloty',
                            SYMBOL: '',
                            SUPPORTED_CURRENCY: false
                        }
                    ],
                    [
                        'SGD',
                        {
                            INTERNAL_ID: '9',
                            ISO_CODE: 'SGD',
                            NAME: 'Singapore',
                            SYMBOL: 'S$',
                            SUPPORTED_CURRENCY: false
                        }
                    ],
                    [
                        'NOK',
                        {
                            INTERNAL_ID: '10',
                            ISO_CODE: 'NOK',
                            NAME: 'Norwegian Krone',
                            SYMBOL: 'kr',
                            SUPPORTED_CURRENCY: false
                        }
                    ],
                    [
                        'INR',
                        {
                            INTERNAL_ID: '11',
                            ISO_CODE: 'INR',
                            NAME: 'Indian Rupee',
                            SYMBOL: 'R',
                            SUPPORTED_CURRENCY: false
                        }
                    ]
                ]);
                this.defaults.DEFAULT_CURRENCY_STRING = 'USD';
                this.defaults.DEFAULT_BILLING_ACCOUNT_SCHEDULE = '1'; // Monthly Anniversary Bill Date
                this.defaults.DEFAULT_SUBSCRIPTION_INITIAL_TERM = '1'; // Monthly
                this.defaults.DEFAULT_BAD_DEBT_ACCOUNT_ID = '479'; // EXPENSES : OTHER CHARGES : Bad Debt
                this.defaults.BAD_DEBT_DIRECT_POSTING_ITEM = '655878'; //Bad-Debt-Direct-Posting
                this.defaults.BAD_DEBT_ADJUSTMENT_ITEM = '5033';
                this.defaults.DEFERRED_REVENUE_SHARED_PLANS_ITEM = '655979'; //Deferred-Revenue-Shared-Plans
                this.defaults.WIRE_TRANSFER_BANK_FEES_DIRECT_POSTING_ITEM = '655877'; //Wire-Transfer-Fees-Direct-Posting
                this.defaults.CHARGEBACK_DIRECT_POSTING_ITEM = '655980'; // Chargeback-Direct-Posting
                this.defaults.VENDOR_EMPLOYEE.DEFAULT_SUBSCRIPTION_FREQUENCY = 'monthly';
                this.defaults.VENDOR_EMPLOYEE.DEFAULT_SUBSCRIPTION_FAMILY_PLAN_ID = '7'; // Employee Comp
                this.defaults.VENDOR_EMPLOYEE.DEFAULT_SUBSCRIPTION_PLAN_ID = '496578'; // Employee Comped
                this.defaults.DEFAULT_CUSTOMER_PUB_SUB_TOPIC_URL =
                    'https://pubsub.googleapis.com/v1/projects/billing-systems/topics/netsuite-customers-staging:publish?access_token=';
                //'https://pubsub.googleapis.com/v1/projects/billing-systems/topics/netsuite-customers-prod:publish?access_token=';
                this.defaults.DEFAULT_SUBSCRIPTION_PUB_SUB_TOPIC_URL =
                    'https://pubsub.googleapis.com/v1/projects/wpe-entitlements-staging/topics/netsuite-subscriptions-staging:publish?access_token=';
                //'https://pubsub.googleapis.com/v1/projects/wpe-entitlements-prod/topics/netsuite-subscriptions-production:publish?access_token=';
                this.defaults.DEFAULT_CUSTOMER_MIGRATION_PUB_SUB_TOPIC_URL =
                    'https://pubsub.googleapis.com/v1/projects/wpe-entitlements-staging/topics/migrations-staging:publish?access_token=';
                this.defaults.DEFAULT_PUB_SUB_GOOGLE_TOKEN_RECORD_ID = 1; //Google Token
                this.defaults.DEFAULT_CUSTOMER_CATEGORY_STANDARD_ID = 6;
                this.defaults.SEND_CUSTOMER_EMAIL_ON_PAYMENT_FAILURE = true;
                this.defaults.DEFAULT_CUSTOMER_CATEGORY_EMPLOYEE_ID = 3; // Employee
                this.SLACK_MESSAGE.ENABLE_NSDEV = true;
                this.SLACK_MESSAGE.ENABLE_NETSUITE_ADMINS = false;
                this.SLACK_MESSAGE.ENABLE_NETSUITE_ERRORS = true;
                this.SLACK_MESSAGE.ENABLE_MIGRATION_ERROR = true;
                this.defaults.COUNTRY_INVOICE_DATA = new Map([
                    [
                        'AT',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Austria',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'BE',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Belgium',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'AU',
                        {
                            VAT_TAX_ID: 'ARN ID #: 300009029957',
                            COUNTRY_NAME: 'Australia',
                            COUNTRY_CURRENCY_CODE: 'AUD',
                            COUNTRY_CURRENCY_SYMBOL: 'A$',
                            VAT_TAX_ID_TYPE_NAME: 'ARN ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'GST',
                            INVOICE_DOCUMENT_NAME: 'TAX INVOICE',
                            REGION: 'APAC'
                        }
                    ],
                    [
                        'BG',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Bulgaria',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'HR',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Croatia',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'CY',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Cyprus',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'CZ',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Czech Republic',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'DK',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Denmark',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'EE',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Estonia',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'FI',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Finland',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'FR',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'France',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'DE',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Germany',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'GR',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Greece',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'HU',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Hungary',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'IE',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Ireland',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'IT',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Italy',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'LV',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Latvia',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'LT',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Lithuania',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'LU',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Luxembourg',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'MT',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Malta',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'NL',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Netherlands',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'PL',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Poland',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'RO',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Romania',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'SK',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Slovakia',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'SI',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Slovenia',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'ES',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Spain',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'SE',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Sweden',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'PT',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Portugal',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'GB',
                        {
                            VAT_TAX_ID: 'VAT ID #: 372577175',
                            COUNTRY_NAME: 'United Kingdom',
                            COUNTRY_CURRENCY_CODE: 'GBP',
                            COUNTRY_CURRENCY_SYMBOL: '£',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'SK',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Slovakia',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'SG',
                        {
                            VAT_TAX_ID: 'GST Reg No ID #: M90373124E',
                            COUNTRY_NAME: 'Singapore',
                            COUNTRY_CURRENCY_CODE: 'SGD',
                            COUNTRY_CURRENCY_SYMBOL: 'S$',
                            VAT_TAX_ID_TYPE_NAME: 'GST Reg No ID # :',
                            COUNTRY_TAX_LINE_ITEM: 'GST',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'APAC'
                        }
                    ],
                    [
                        'US',
                        {
                            VAT_TAX_ID: 'Tax ID #: 27-3155665',
                            COUNTRY_NAME: 'United States',
                            COUNTRY_CURRENCY_CODE: 'USD',
                            COUNTRY_CURRENCY_SYMBOL: '$',
                            VAT_TAX_ID_TYPE_NAME: 'Tax ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'Sales Tax',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'NA'
                        }
                    ],
                    [
                        'IN',
                        {
                            VAT_TAX_ID: 'GSTIN #: 9921USA29001OSS',
                            COUNTRY_NAME: 'India',
                            COUNTRY_CURRENCY_CODE: 'INR',
                            COUNTRY_CURRENCY_SYMBOL: '₹',
                            VAT_TAX_ID_TYPE_NAME: 'GSTIN #:',
                            COUNTRY_TAX_LINE_ITEM: 'IGST',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'APAC'
                        }
                    ],
                    [
                        'ZA',
                        {
                            VAT_TAX_ID: 'VAT ID #: 4440284588',
                            COUNTRY_NAME: 'South Africa',
                            COUNTRY_CURRENCY_CODE: 'ZAR',
                            COUNTRY_CURRENCY_SYMBOL: 'R',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'NO',
                        {
                            VAT_TAX_ID: 'VAT ID #: 2045656',
                            COUNTRY_NAME: 'Norway',
                            COUNTRY_CURRENCY_CODE: 'NOK',
                            COUNTRY_CURRENCY_SYMBOL: 'kr',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'CA',
                        {
                            VAT_TAX_ID: 'Tax ID #: 27-3155665',
                            COUNTRY_NAME: 'Canada',
                            COUNTRY_CURRENCY_CODE: 'USD',
                            COUNTRY_CURRENCY_SYMBOL: '$',
                            VAT_TAX_ID_TYPE_NAME: 'Tax ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'Sales Tax',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'NA'
                        }
                    ],
                    [
                        'RU',
                        {
                            VAT_TAX_ID: 'Tax ID #: 27-3155665',
                            COUNTRY_NAME: 'Canada',
                            COUNTRY_CURRENCY_CODE: 'USD',
                            COUNTRY_CURRENCY_SYMBOL: '$',
                            VAT_TAX_ID_TYPE_NAME: 'Tax ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'Sales Tax',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ]
                ]);
                this.defaults.VENDOR_CATEGORY_EMPLOYEE = '5'; // Employee
                this.defaults.VENDOR_CATEGORY_CONTRACTOR = '49'; // Contractor
                this.defaults.VENDOR_CATEGORY_CONTINGENT_WORKER = '50'; // Contingent Worker
                this.defaults.PAY_INVOICE_DEPLOYMENT_ID = 14559;
                this.defaults.PRIMARY_CONTACT_ID = -10; // Primary Contact
                this.defaults.BILLING_CONTACT_ID = 1; // Billing Contact
                this.defaults.DEFAULT_MAX_DAYS_WITH_UNPAID_BALANCE = '16';
                this.defaults.DEFAULT_MAX_DAYS_BEFORE_MOVE_BAD_DEBT_TO_GL = '10';
                // this.defaults.DEFAULT_COUPON_REVREC_RULE = '';
                // this.defaults.DISCOUNTS.DISCOUNT_ITEM = '653676'; // Discount Item For Accounting
                this.defaults.GL_ACCOUNTS.UNDEPOSITED_FUNDS = '116'; // Undeposited Funds
                this.defaults.GL_ACCOUNTS.AR_ACCOUNT = '338'; // Stripe
                this.defaults.GL_ACCOUNTS.AR_ACCOUNT_JPMC = '1985'; // JPMC
                this.defaults.GL_ACCOUNTS.DEFERRED_REVENUE_COUPONS = '1857'; // Deferred Revenue Coupons
                this.defaults.GL_ACCOUNTS.REVENUE_COUPONS = '1858'; // Revenue Coupons
                this.defaults.GL_ACCOUNTS.CASH_SQUARE_1_CHECKING = '334'; // Square 1 Checking
                this.defaults.GL_ACCOUNTS.CASH_JPMC_OPERATING_ACCOUNT = '1683'; // JPMC Operating Account
                this.defaults.SHORT_TERM_TAX_LIABILITY = '1871'; // 25102 SHORT-TERM TAX LIABILITY : Sales Tax
                this.defaults.TAXES_SALES_USE_TAX = '486'; // 70101 TAXES : Sales/Use Tax
                this.defaults.GL_ACCOUNTS.CASH_JPMC_FLYWHEEL_OPERATING_ACCOUNT = '1856'; // JPMC FW Operating Account
                this.defaults.PAYMENT_SOURCE_STRIPE = 'Stripe';
                this.defaults.PAYMENT_SOURCE_CYBERSOURCE = 'Cybersource';
                this.defaults.PAYMENT_INSTRUMENT_TOKEN_METHOD_ID = '10'; // Payment Card Token
                this.defaults.PAYMENT_INSTRUMENT_TOKEN_FAMILY_ID = '1'; // Cybersource
                this.defaults.PAYMENT_INSTRUMENT_STRIPE_PAYMENT_CARD_TOKEN_METHOD_ID = '22'; // Payment Card Token
                this.defaults.PAYMENT_INSTRUMENT_STRIPE_DUMMY_GATEWAY_TOKEN_FAMILY_ID = '12'; // Stripe Dummy Gateway
                this.defaults.DEFAULT_CUSTOMER_TERM_ON_RECEIPT = '4'; // ON Receipt
                this.defaults.DEFAULT_CUSTOMER_TERM_ON_RECEIPT_3DS = '12'; // On Receipt 3DS
                this.defaults.DEFAULT_CUSTOMER_TERM_NET_30 = '2';
                this.defaults.DEFAULT_CUSTOMER_AWS_TERM = '11'; //AWS
                this.defaults.GLOBAL_INGRESS_BETA_ITEM = '365467'; //global-ingress-beta
                this.defaults.PAYMENT_DAYS_TO_RETRY = [2, 4, 6, 8, 10, 12, 14];
                this.defaults.BILLING_EMAIL = 'https://signup-billing-form-staging.herokuapp.com/?sales_order=';
                this.defaults.SIGNUP_LINK = 'https://dotcomfeature.wpengine.com/plans/';
                this.defaults.WPE_PROMOTION_DETAIL_RECTYPE = '3062';
                this.defaults.WORKDAY_RESTLET_USER = '27088766';
                this.defaults.HOST_KEY_TOOL_URL = 'https://ursuscode.com/tools/sshkeyscan.php?url=';
                this.defaults.BUI_ACCOUNT_LINK = 'https://my.wpengine.com/admin/billing/accounts/';
                this.defaults.STRIPE_URL = 'https://api.stripe.com/v1/payouts?status=paid&created%5Bgt%5D=';
                this.defaults.STRIPE_BALANCE_TRANSACTION_URL =
                    'https://api.stripe.com/v1/balance_transactions?limit=100&payout=';
                this.defaults.STRIPE_CHARGES_URL = 'https://api.stripe.com/v1/charges/';
                this.defaults.STRIPE_REFUNDS_URL = 'https://api.stripe.com/v1/refunds/';
                this.defaults.STRIPE_REFUNDS_CHARGE_URL = 'https://api.stripe.com/v1/refunds?charge=';
                this.defaults.STRIPE_DISPUTE_CHARGES_URL = 'https://api.stripe.com/v1/disputes?charge=';
                this.defaults.STRIPE_DISPUTE_URL = 'https://api.stripe.com/v1/disputes/';
                this.defaults.STRIPE_CUSTOMERS_URL = 'https://api.stripe.com/v1/customers/';
                this.defaults.STRIPE_PAYMENT_INTENTS_URL = 'https://api.stripe.com/v1/payment_intents';
                this.defaults.STRIPE_CONFIRM_PAYMENT_INTENTS_URL =
                    'https://api.stripe.com/v1/payment_intents/${paymentIntentId}/confirm';
                this.defaults.STRIPE_CREATE_CUSTOMER_URL = 'https://api.stripe.com/v1/customers';
                this.defaults.STRIPE_CREATE_PAYMENT_METHOD_URL = 'https://api.stripe.com/v1/payment_methods';
                this.defaults.DATA_CENTER_NAME = 'us-central1';
                this.departments.SALES = '27'; // 3000 Sales
                this.departments.FINANCE_AND_ACCOUNTING = '2'; //1300 Accounting & Finance

                this.subscriptionTerms.ONE_WEEK = '3'; //(TODO: missing in Production)
                // this.subscriptionTerms.SEVEN_DAYS = ''; (TODO: missing in Production)
                this.subscriptionTerms.CUSTOM_TERM = '-102'; // Custom Term
                this.subscriptionTerms.EVERGREEN_TERM = '-101'; // evergreen Term
                this.subscriptionTerms.EVERGREEN_YEARLY = '2'; // Evergreen Yearly
                this.subscriptionTerms.MONTHLY = '1'; // Monthly
                this.communications.SEND_SUBSCRIPTION_COMMUNICATION_TO_SALES_MGR = 'F'; // (TODO)
                this.communications.EMAIL_DAYS_BEFORE_SUBSCRIPTION_EXPIRATION_REMINDER = '7'; // (TODO)
                this.communications.WPE_CUSTOMER_INVOICE_EMAIL_TEMPLATE_ID = '2';
                this.communications.WPE_CUSTOMER_INVOICE_EMAIL_AUTHOR_ID = '2450095';
                this.communications.WPE_CASH_APPLICATION_SUMMARY_EMAIL_RECIPIENTS = []; // Email Address //Employee internal ids who will receive this message
                this.communications.WPE_CUSTOMER_SALES_ORDER_EMAIL_TEMPLATE_ID = '210';
                this.communications.WPE_CUSTOMER_FAILED_PAYMENT_TEMPLATE_ID = '211';
                this.communications.WPE_CUSTOMER_FAILED_SIGNUP_PAYMENT_TEMPLATE_ID = '212';
                this.communications.GENERIC_AUTH_CUSTOMER_ERROR_MESSAGE =
                    'We experienced a technical issue charging your card. ' +
                    'This does not mean your card was declined. Please attempt your transaction again.';

                this.communications.WPE_CUSTOMER_MISSING_PAYMENT_INSTRUMENT_TEMPLATE_ID = '217';

                this.communications.GENERIC_CUSTOMER_PAYMENT_FAILED_MESSAGE =
                    'We were unable to process your payment. Please reach out to our billing department so they can help with resolution.';
                this.PAYMENT_PROCESSOR_AUTHENTICATION_ERRORS = [];

                // this.employees.BSG = ''; (TODO: cant find this)
                this.o2c.DAYS_BEFORE_SPECIAL_PROJECT_EXPIRES = 1;
                this.o2c.CONTACT_EMAIL = 'order-entry@wpengine.com'; // Email address from NSDEV-1866
                this.planTypes.UPGRADE = 2; // Upgraded Subscription
                this.planTypes.DOWNGRADE = 3; // Downgrade Subscription
                this.employeeIds.JASON = '26106752'; // Jason Claxton
                this.employeeIds.DAVID = '29388888'; // David Papismedov
                this.employeeIds.BLAKE = '27270706'; // Blake Versiga
                this.employeeIds.VLAD = ''; // Vlad Kononiaka';
                this.JPMC.CHARGEBACKS = '17641910'; // Chargebacks
                this.JPMC.CHECKS = '17641911'; // Checks
                this.JPMC.PROCESSED_CHARGEBACKS = '17641914'; // Processed Chargebacks
                this.JPMC.PROCESSED_CHECKS = '17641915'; // Processed Checks
                this.JPMC.PROCESSED_WIRES = '17641916'; // Processed Wires
                this.JPMC.WIRES = '17641912'; // Wires
                this.JPMC.EXCEPTIONREPORTS = '17641917'; // Exception Reports
                this.SHARE_A_SALE.MERCHANT_ID = '';
                this.SHARE_A_SALE.TOKEN = '';
                this.SHARE_A_SALE.SECRET = '';
                this.SHARE_A_SALE.VERSION = '';
                this.SHARE_A_SALE.BASE_URL = '';
                this.SHARE_A_SALE.SPECIAL_ARRANGEMENTS = [
                    { id: '593138', rate: '200' }, // Nick Reese
                    { id: '164203', rate: '200' }, // Lee Chow Chung
                    { id: '589286', rate: '200' }, // Brian Kraft
                    { id: '422250', rate: '250' } // Sayed (wpbeginner)
                ];
                this.SHARE_A_SALE.AFFILIATE_COMMISION_DAYS = 60;
                this.CONTACT_ROLE.PRIMARY_ID = -10; // Primary Contact
                this.CONTACT_ROLE.BILLING_ID = 1; // Billing Contact
                this.CONTACT_ROLE.PAYMENT_INSTRUMENT_ID = 2; // Payment Instrument Contact
                this.CLASSIC_REVREC.SERVICE_ITEM_FOR_ACCOUNTING = '656181'; //Service Item For Accounting

                this.CUSTOMER_STATUS.CLOSED_WON = '13'; // Customer-Closed Won
                this.CUSTOMER_STATUS.LOST_CUSTOMER = '16'; // Customer-Lost Customer
                this.CUSTOMER_STATUS.RENEWAL = '15'; // CUSTOMER-Renewal
                this.CHARGEBACK_STATES.CREATED = '1'; // created
                this.CHARGEBACK_STATES.EVIDENCE_SUBMITTED = '2'; // EVIDENCE_SUBMITTED
                this.CHARGEBACK_STATES.NEEDS_MORE_INFORMATION = '3'; // Need more information
                this.CHARGEBACK_STATES.WON = '4'; // Won
                this.CHARGEBACK_STATES.LOST = '5'; // Lost
                this.CHARGEBACK_STATES.CLOSED = '6'; // CLOSED
                this.CHARGE_STATUS.ONETIME = '1'; // ONETIME
                this.CHARGE_STATUS.RECURRING = '2'; // RECURRING
                this.CHARGE_STATUS.USAGE = '3'; // USAGE
                this.TAX_AGENCY.AVALARA = '29625538'; // AVALARA
                this.TAX_CODES.AVATAX = '652379'; // AVATAX
                this.TAX_CODES.AVATAX_CAN = ''; //TAX Group Avatax - Can
                this.TAX_CODES.NONTAXABLE = '-7'; //TAX Non-Taxable
                this.TAX_CODES.UNDEF_CAN = '';
                this.JPMC_SFTP.HOST_KEY = '';
                this.JPMC_SFTP.URL = ''; // 'netconnectbatch1.chasepaymentech.net'; ****JC 1/25****
                this.JPMC_SFTP.NETSUITE_KEY_ID = ''; // 'custkey_wpe_jpmc_sftp'; ****JC 1/25****
                this.JPMC_SFTP.DOWNLOADED_FILE_FOLDER = ''; // '20052851'; // JPMC_SFTP.DOWNLOADED_FILE_FOLDER ****JC 1/25****
                this.JPMC_SFTP.CSV_FILE_FOLDER = '20271883'; // JPMC_SFTP.CSV
                this.JPMC_SFTP.CSV_PROCESSED_FILE_FOLDER = '20271884'; // JPMC_SFTP.CSV.PROCESSED
                this.JPMC_SFTP.SFTP_USERNAME = 'SPQMKJT7'; // SFTP Username
                this.JPMC_SFTP.SFTP_PASSWORD = '';
                this.JPMC_SFTP.PORT = 22;
                this.AMEX_SFTP.URL = 'fsgateway.americanexpress.com'; //'fsgateway.americanexpress.com'; ****JC 1/25****
                this.AMEX_SFTP.DOWNLOADED_FILE_FOLDER = '20695039'; // AMEX_SFTP
                this.AMEX_SFTP.CSV_PROCESSED_FILE_FOLDER = '20695040'; // AMEX_SFTP.PROCESSED
                this.AMEX_SFTP.PORT = 22;
                this.CUSTOMER_CATEGORY.AGENCY = '';
                this.CUSTOMER_CATEGORY.AWS_MARKETPLACE = '';
                this.CUSTOMER_CATEGORY.EMPLOYEE = '';
                this.CUSTOMER_CATEGORY.ENTERPRISE_WHITE_GLOVE = '';
                this.CUSTOMER_CATEGORY.SMB = '';
                this.CUSTOMER_CATEGORY.STANDARD = '';
                this.FILE_CABINET.CONTACTS_UPLOAD_FOLDER_ID = '20453408'; // File Cabinet > User Documents > Contacts
                this.FILE_CABINET.CONTACTS_PROCESSED_FOLDER_ID = '20453409'; // File Cabinet > User Documents > Contacts > Processed
                this.FILE_CABINET.USER_DOCUMENTS_FOLDER = -20;
                this.FILE_CABINET.CUSTOMER_SUBSCRIPTION_PROFILES = 24275061;
                this.UPGRADE_DOWNGRADE_HOLD_MUSIC.forTheLoveOfMoneyUrl =
                    'https://3980483-sb3.app.netsuite.com/core/media/media.nl?id=20305845&c=3980483_SB3&h=bKOHABtUdtTO3_p2h_NFlBsSUUUqW2LK_RnuA_3aBaghkNsi&_xt=.mp3';
                this.UPGRADE_DOWNGRADE_HOLD_MUSIC.iNeedADollarUrl =
                    'https://3980483-sb3.app.netsuite.com/core/media/media.nl?id=20305846&c=3980483_SB3&h=av-PCIJ3XARGOsg-KWjjVlLMgZE9fM6crECKYk1ptm6QPifL&_xt=.mp3';
                this.UPGRADE_DOWNGRADE_HOLD_MUSIC.moneyUrl =
                    'https://3980483-sb3.app.netsuite.com/core/media/media.nl?id=20305847&c=3980483_SB3&h=g31BYRu3juP2UbmR076ccMTQmtYe8iPbQBlNxHjWVx6FywI5&_xt=.mp3';
                this.RECURRENCE.MONTHLY = '1';
                this.RECURRENCE.ANNUALLY = '2';
                //this.RECURRENCE.QUARTERLY = '';
                this.TAX_GROUPS.AVATAX_CAN = '';
                this.TAX_GROUPS.AVATAX_CAN_BC = '';
                this.TAX_GROUPS.CA_PST_BC = '759161';
                this.TAX_GROUPS.AVATAX_CAN_QC = '';
                this.TAX_GROUPS.AVATAX_CAN_SK = '';
                this.TAX_GROUPS.CA_PST_SK = '759164';
                this.TAX_GROUPS.UNDEF_CA = '789199'; // UNDEF-CAN
                this.TAX_GROUPS.UNDEF_CAN = '789199'; // UNDEF-CAN
                this.TAX_GROUPS.NONTAXABLE = '759156'; // CA-Zero
                this.NSDEV_GROUP = '32056790';
                this.SALES_ORDER_DISCOUNT_DESCRIPTION_ITEM = '796203';
                this.FILE_CABINET.WORKDAY_FOLDER_ID = '17636408';
                this.ADD_ON_PRICE_RECURRENCE.MONTHLY = '1';
                this.ADD_ON_PRICE_RECURRENCE.YEARLY = '2';
                this.ADD_ON_PRICE_RECURRENCE.ANNUALLY = '101';
                this.ADD_ON_PRICE_RECURRENCE.QUARTERLY = '102';
                this.JE_APPROVER.CHARGEBACKS = 29452103; // Jennifer Foster  22656107; // Rachel LaVelle
                this.ATE_INTEGRATION_AGENCY_ID_URL =
                    'https://wpe-one-agency-staging.wpesvc.net/api/v1/conversion/create';
                this.ATE_INTEGRATION_AGENCY_ID_TOKEN = '$0949016924674d7236b284f22e7$'; //Regarding Andrew Oikle statement - ATE tokens sould be the same on each environment
                this.PRICEBOOK_REGION_BASE = 1;
                this.PRICEBOOK_REGION_GER = 6;
                this.GOOD_FAITH_CREDITS.GOOD_FAITH_CREDIT_BILLING = '3139';
                this.GOOD_FAITH_CREDITS.GOOD_FAITH_CREDIT_BILLING_FOREIGN = '933728';
                this.PROMOTION_STATUS.ACTIVE = '1';
                this.PROMOTION_STATUS.INACTIVE = '2';
                this.PROMOTION_STATUS.EXPIRED = '3';
                this.SUBSCRIPTION_PLAN.SERVER_TYPE_SHARED = '1';
                this.SUBSCRIPTION_PLAN.SERVER_TYPE_DEDICATED = '2';
                this.PAYMENT_OPTIONS.CASH = '1';
                this.PAYMENT_OPTIONS.CHECK = '2';
                this.PAYMENT_OPTIONS.WIRE_TRANSFER = '4641205';
                this.CHANGE_ORDER_REASON.NEW_SUBSCRIPTION = '1';
                this.CHANGE_ORDER_REASON.UPGRADED_SUBSCRIPTION = '2';
                this.CHANGE_ORDER_REASON.DOWNGRADED_SUBSCRIPTION = '3';
                this.CHANGE_ORDER_REASON.PROJECT_START = '4';
                this.CHANGE_ORDER_REASON.PROJECT_END = '5';
                this.CHANGE_ORDER_REASON.UNPAID = '6';
                this.CHANGE_ORDER_REASON.BAD_DEBT = '7';
                this.CHANGE_ORDER_REASON.BAD_DEBT_PAID = '8';
                this.CHANGE_ORDER_REASON.ADD_ON_MODIFICATION = '';
                this.CHANGE_ORDER_REASON.CUSTOMER_TERMINATION = '';
                this.MIGRATION_UPDATE_URL = '';
                this.MIGRATION_UPDATE_EMAIL_TEMPLATE = '';
                this.MIGRATION_PROMOTION_TEMPLATE = 213;
                this.PAYMENT_METHODS.STRIPE = 23;
                this.PAYMENT_METHODS.CASH = 1; // Cash
                this.PAYMENT_METHODS.CHECK = 2; // Check
                this.PAYMENT_METHODS.WIRE_TRANSFER = 7; // Wire Transfer
                this.PAYMENT_OPTIONS.STRIPE = 7251231;
                this.DUMMY_ITEM_FOR_CLOSING_SALES_ORDER = '940450';
            } else if (environment === 'sb2') {
                this.defaults.DEFAULT_ENVIRONMENT = 'SB2';
                this.defaults.DEFAULT_SUBSIDIARY = '1'; // WPE
                this.defaults.FLYWHEEL_SUBSIDIARY = '9'; // Flywheel
                this.defaults.DEFAULT_LOCATION = '1'; // Austin, TX - Downtown
                this.defaults.DEFAULT_DEPARTMENT = '44'; // 9999 Balance Sheet
                this.defaults.DEFAULT_CURRENCY = '1'; // USD
                this.defaults.DEFAULT_CURRENCY_LIST = new Map([
                    ['1', { INTERNAL_ID: '1', ISO_CODE: 'USD', NAME: 'USA', SYMBOL: '$' }],
                    ['2', { INTERNAL_ID: '2', ISO_CODE: 'GBP', NAME: 'British pound', SYMBOL: '£' }],
                    ['3', { INTERNAL_ID: '3', ISO_CODE: 'CAD', NAME: 'Canadian Dollar', SYMBOL: '$' }],
                    ['4', { INTERNAL_ID: '4', ISO_CODE: 'EUR', NAME: 'Euro', SYMBOL: '€' }],
                    ['5', { INTERNAL_ID: '5', ISO_CODE: 'SEK', NAME: 'Swedish Krona', SYMBOL: 'kr' }],
                    ['6', { INTERNAL_ID: '6', ISO_CODE: 'AUD', NAME: 'Australian Dollar', SYMBOL: '$' }],
                    ['7', { INTERNAL_ID: '7', ISO_CODE: 'ZAR', NAME: 'South African Rand', SYMBOL: '' }],
                    ['8', { INTERNAL_ID: '8', ISO_CODE: 'PLN', NAME: 'Polish zloty', SYMBOL: '' }],
                    ['9', { INTERNAL_ID: '9', ISO_CODE: 'SGD', NAME: 'Singapore', SYMBOL: 'S$' }],
                    ['10', { INTERNAL_ID: '10', ISO_CODE: 'NOK', NAME: 'Norwegian Krone', SYMBOL: 'kr' }],
                    ['11', { INTERNAL_ID: '11', ISO_CODE: 'INR', NAME: 'Indian Rupee', SYMBOL: '' }],
                    ['USD', { INTERNAL_ID: '1', ISO_CODE: 'USD', NAME: 'USA', SYMBOL: '$' }],
                    ['GBP', { INTERNAL_ID: '2', ISO_CODE: 'GBP', NAME: 'British pound', SYMBOL: '£' }],
                    ['CAD', { INTERNAL_ID: '3', ISO_CODE: 'CAD', NAME: 'Canadian Dollar', SYMBOL: '$' }],
                    ['EUR', { INTERNAL_ID: '4', ISO_CODE: 'EUR', NAME: 'Euro', SYMBOL: '€' }],
                    ['SEK', { INTERNAL_ID: '5', ISO_CODE: 'SEK', NAME: 'Swedish Krona', SYMBOL: 'kr' }],
                    ['AUD', { INTERNAL_ID: '6', ISO_CODE: 'AUD', NAME: 'Australian Dollar', SYMBOL: '$' }],
                    ['ZAR', { INTERNAL_ID: '7', ISO_CODE: 'ZAR', NAME: 'South African Rand', SYMBOL: 'R' }],
                    ['PLN', { INTERNAL_ID: '8', ISO_CODE: 'PLN', NAME: 'Polish zloty', SYMBOL: '' }],
                    ['SGD', { INTERNAL_ID: '9', ISO_CODE: 'SGD', NAME: 'Singapore', SYMBOL: 'S$' }],
                    ['NOK', { INTERNAL_ID: '10', ISO_CODE: 'NOK', NAME: 'Norwegian Krone', SYMBOL: 'kr' }],
                    ['INR', { INTERNAL_ID: '11', ISO_CODE: 'INR', NAME: 'Indian Rupee', SYMBOL: 'R' }]
                ]);
                this.defaults.DEFAULT_CURRENCY_STRING = 'USD';
                this.defaults.DEFAULT_BILLING_ACCOUNT_SCHEDULE = '1'; // Monthly Anniversary Bill Date
                this.defaults.DEFAULT_SUBSCRIPTION_INITIAL_TERM = '1'; // Monthly
                this.defaults.DEFAULT_BAD_DEBT_ACCOUNT_ID = '479'; // EXPENSES : OTHER CHARGES : Bad Debt
                this.defaults.BAD_DEBT_DIRECT_POSTING_ITEM = '655878'; //Bad-Debt-Direct-Posting
                // this.defaults.BAD_DEBT_ADJUSTMENT_ITEM = '5033'; // Bad Debt Adjustment
                this.defaults.DEFERRED_REVENUE_SHARED_PLANS_ITEM = '655979'; //Deferred-Revenue-Shared-Plans
                this.defaults.WIRE_TRANSFER_BANK_FEES_DIRECT_POSTING_ITEM = '655877'; //Wire-Transfer-Fees-Direct-Posting
                this.defaults.CHARGEBACK_DIRECT_POSTING_ITEM = '655980'; // Chargeback-Direct-Posting
                this.defaults.VENDOR_EMPLOYEE.DEFAULT_SUBSCRIPTION_FREQUENCY = 'monthly';
                this.defaults.VENDOR_EMPLOYEE.DEFAULT_SUBSCRIPTION_FAMILY_PLAN_ID = '7'; // Employee Comp
                this.defaults.VENDOR_EMPLOYEE.DEFAULT_SUBSCRIPTION_PLAN_ID = '496578'; // Employee Comped
                this.defaults.DEFAULT_CUSTOMER_PUB_SUB_TOPIC_URL = ''; // 'https://pubsub.googleapis.com/v1/projects/billing-systems/topics/netsuite-customers-prod:publish?access_token='; ****JC 1/25****
                this.defaults.DEFAULT_SUBSCRIPTION_PUB_SUB_TOPIC_URL = ''; // 'https://pubsub.googleapis.com/v1/projects/wpe-entitlements-prod/topics/netsuite-subscriptions-production:publish?access_token='; ****JC 1/25****
                this.defaults.DEFAULT_CUSTOMER_MIGRATION_PUB_SUB_TOPIC_URL = ''; // 'https://pubsub.googleapis.com/v1/projects/wpe-entitlements-prod/topics/migrations-prod:publish?access_token='; ****JC 1/25****
                this.defaults.DEFAULT_PUB_SUB_GOOGLE_TOKEN_RECORD_ID = 1;
                this.defaults.DEFAULT_CUSTOMER_CATEGORY_STANDARD_ID = 6;
                this.defaults.PRIMARY_CONTACT_ID = -10; // Primary Contact
                this.defaults.BILLING_CONTACT_ID = 1; // Billing Contact
                this.defaults.DEFAULT_MAX_DAYS_WITH_UNPAID_BALANCE = '16';
                this.defaults.DEFAULT_MAX_DAYS_BEFORE_MOVE_BAD_DEBT_TO_GL = '28';
                // this.defaults.DEFAULT_COUPON_REVREC_RULE = '';
                this.defaults.SEND_CUSTOMER_EMAIL_ON_PAYMENT_FAILURE = true;
                this.defaults.DEFAULT_CUSTOMER_CATEGORY_EMPLOYEE_ID = 3; // Employee
                this.SLACK_MESSAGE.ENABLE_NSDEV = false;
                this.SLACK_MESSAGE.ENABLE_NETSUITE_ADMINS = false;
                this.SLACK_MESSAGE.ENABLE_NETSUITE_ERRORS = true;
                this.SLACK_MESSAGE.ENABLE_MIGRATION_ERROR = false;
                this.defaults.COUNTRY_INVOICE_DATA = new Map([
                    [
                        'AT',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Austria',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'BE',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Belgium',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'AU',
                        {
                            VAT_TAX_ID: 'ARN ID #: 300009029957',
                            COUNTRY_NAME: 'Australia',
                            COUNTRY_CURRENCY_CODE: 'AUD',
                            COUNTRY_CURRENCY_SYMBOL: 'A$',
                            VAT_TAX_ID_TYPE_NAME: 'ARN ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'GST',
                            INVOICE_DOCUMENT_NAME: 'TAX INVOICE',
                            REGION: 'APAC'
                        }
                    ],
                    [
                        'BG',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Bulgaria',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'HR',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Croatia',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'CY',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Cyprus',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'CZ',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Czech Republic',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'DK',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Denmark',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'EE',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Estonia',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'FI',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Finland',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'FR',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'France',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'DE',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Germany',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'GR',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Greece',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'HU',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Hungary',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'IE',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Ireland',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'IT',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Italy',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'LV',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Latvia',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'LT',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Lithuania',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'LU',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Luxembourg',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'MT',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Malta',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'NL',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Netherlands',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'PL',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Poland',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'RO',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Romania',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'SK',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Slovakia',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'SI',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Slovenia',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'ES',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Spain',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'SE',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Sweden',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'PT',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Portugal',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'GB',
                        {
                            VAT_TAX_ID: 'VAT ID #: 372577175',
                            COUNTRY_NAME: 'United Kingdom',
                            COUNTRY_CURRENCY_CODE: 'GBP',
                            COUNTRY_CURRENCY_SYMBOL: '£',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'SK',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Slovakia',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'SG',
                        {
                            VAT_TAX_ID: 'GST Reg No ID #: M90373124E',
                            COUNTRY_NAME: 'Singapore',
                            COUNTRY_CURRENCY_CODE: 'SGD',
                            COUNTRY_CURRENCY_SYMBOL: 'S$',
                            VAT_TAX_ID_TYPE_NAME: 'GST Reg No ID # :',
                            COUNTRY_TAX_LINE_ITEM: 'GST',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'APAC'
                        }
                    ],
                    [
                        'US',
                        {
                            VAT_TAX_ID: 'Tax ID #: 27-3155665',
                            COUNTRY_NAME: 'United States',
                            COUNTRY_CURRENCY_CODE: 'USD',
                            COUNTRY_CURRENCY_SYMBOL: '$',
                            VAT_TAX_ID_TYPE_NAME: 'Tax ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'Sales Tax',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'NA'
                        }
                    ],
                    [
                        'IN',
                        {
                            VAT_TAX_ID: 'GSTIN #: 9921USA29001OSS',
                            COUNTRY_NAME: 'India',
                            COUNTRY_CURRENCY_CODE: 'INR',
                            COUNTRY_CURRENCY_SYMBOL: '₹',
                            VAT_TAX_ID_TYPE_NAME: 'GSTIN #:',
                            COUNTRY_TAX_LINE_ITEM: 'IGST',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'APAC'
                        }
                    ],
                    [
                        'ZA',
                        {
                            VAT_TAX_ID: 'VAT ID #: 4440284588',
                            COUNTRY_NAME: 'South Africa',
                            COUNTRY_CURRENCY_CODE: 'ZAR',
                            COUNTRY_CURRENCY_SYMBOL: 'R',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'NO',
                        {
                            VAT_TAX_ID: 'VAT ID #: 2045656',
                            COUNTRY_NAME: 'Norway',
                            COUNTRY_CURRENCY_CODE: 'NOK',
                            COUNTRY_CURRENCY_SYMBOL: 'kr',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'CA',
                        {
                            VAT_TAX_ID: 'Tax ID #: 27-3155665',
                            COUNTRY_NAME: 'Canada',
                            COUNTRY_CURRENCY_CODE: 'USD',
                            COUNTRY_CURRENCY_SYMBOL: '$',
                            VAT_TAX_ID_TYPE_NAME: 'Tax ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'Sales Tax',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'NA'
                        }
                    ],
                    [
                        'RU',
                        {
                            VAT_TAX_ID: 'Tax ID #: 27-3155665',
                            COUNTRY_NAME: 'Canada',
                            COUNTRY_CURRENCY_CODE: 'USD',
                            COUNTRY_CURRENCY_SYMBOL: '$',
                            VAT_TAX_ID_TYPE_NAME: 'Tax ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'Sales Tax',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ]
                ]);
                this.defaults.VENDOR_CATEGORY_EMPLOYEE = '5'; // Employee
                this.defaults.VENDOR_CATEGORY_CONTRACTOR = '49'; // Contractor
                this.defaults.VENDOR_CATEGORY_CONTINGENT_WORKER = '50'; // Contingent Worker
                this.defaults.PAY_INVOICE_DEPLOYMENT_ID = 14559;
                // this.defaults.DISCOUNTS.DISCOUNT_ITEM = '653676'; // Discount Item For Accounting
                this.defaults.GL_ACCOUNTS.UNDEPOSITED_FUNDS = '116'; // Undeposited Funds
                this.defaults.GL_ACCOUNTS.AR_ACCOUNT = '338'; // Stripe

                this.defaults.GL_ACCOUNTS.AR_ACCOUNT_JPMC = '1985'; // JPMC
                this.defaults.GL_ACCOUNTS.DEFERRED_REVENUE_COUPONS = '1857'; // Deferred Revenue Coupons
                this.defaults.GL_ACCOUNTS.REVENUE_COUPONS = '1858'; // Revenue Coupons
                this.defaults.GL_ACCOUNTS.CASH_SQUARE_1_CHECKING = '334'; // Square 1 Checking
                this.defaults.GL_ACCOUNTS.CASH_JPMC_OPERATING_ACCOUNT = '1683'; // JPMC Operating Account
                this.defaults.SHORT_TERM_TAX_LIABILITY = '1871'; // 25102 SHORT-TERM TAX LIABILITY : Sales Tax
                this.defaults.TAXES_SALES_USE_TAX = '486'; // 70101 TAXES : Sales/Use Tax
                this.defaults.GL_ACCOUNTS.CASH_JPMC_FLYWHEEL_OPERATING_ACCOUNT = '1856'; // JPMC FW Operating Account
                this.defaults.PAYMENT_SOURCE_STRIPE = 'Stripe';
                this.defaults.PAYMENT_SOURCE_CYBERSOURCE = 'Cybersource';
                this.defaults.PAYMENT_INSTRUMENT_TOKEN_METHOD_ID = '10'; // Payment Card Token
                this.defaults.PAYMENT_INSTRUMENT_TOKEN_FAMILY_ID = '1'; // Cybersource
                this.defaults.PAYMENT_INSTRUMENT_STRIPE_PAYMENT_CARD_TOKEN_METHOD_ID = '';
                this.defaults.PAYMENT_INSTRUMENT_STRIPE_DUMMY_GATEWAY_TOKEN_FAMILY_ID = '';
                this.defaults.DEFAULT_CUSTOMER_TERM_ON_RECEIPT = '4'; // ON Receipt
                this.defaults.DEFAULT_CUSTOMER_TERM_ON_RECEIPT_3DS = '12'; // On Receipt 3DS
                this.defaults.DEFAULT_CUSTOMER_TERM_NET_30 = '2';
                this.defaults.DEFAULT_CUSTOMER_AWS_TERM = '11'; //AWS
                this.defaults.GLOBAL_INGRESS_BETA_ITEM = '365467'; //global-ingress-beta
                this.defaults.PAYMENT_DAYS_TO_RETRY = [2, 4, 6, 8, 10, 12, 14];
                this.defaults.BILLING_EMAIL = ''; //'https://payments.wpengine.com/?sales_order='; ****JC 1/25****
                this.defaults.SIGNUP_LINK = 'https://dotcomfeature.wpengine.com/plans/';
                this.defaults.WPE_PROMOTION_DETAIL_RECTYPE = '3062';
                this.defaults.WORKDAY_RESTLET_USER = '27088766';
                this.defaults.HOST_KEY_TOOL_URL = 'https://ursuscode.com/tools/sshkeyscan.php?url=';
                this.defaults.BUI_ACCOUNT_LINK = 'https://my.wpengine.com/admin/billing/accounts/';
                this.defaults.STRIPE_URL = 'https://api.stripe.com/v1/payouts?status=paid&created%5Bgt%5D=';
                this.defaults.STRIPE_BALANCE_TRANSACTION_URL =
                    'https://api.stripe.com/v1/balance_transactions?limit=100&payout=';
                this.defaults.STRIPE_CHARGES_URL = 'https://api.stripe.com/v1/charges/';
                this.defaults.STRIPE_REFUNDS_URL = 'https://api.stripe.com/v1/refunds/';
                this.defaults.STRIPE_REFUNDS_CHARGE_URL = 'https://api.stripe.com/v1/refunds?charge=';
                this.defaults.STRIPE_DISPUTE_CHARGES_URL = 'https://api.stripe.com/v1/disputes?charge=';
                this.defaults.STRIPE_DISPUTE_URL = 'https://api.stripe.com/v1/disputes/';
                this.defaults.STRIPE_CUSTOMERS_URL = 'https://api.stripe.com/v1/customers/';
                this.defaults.STRIPE_PAYMENT_INTENTS_URL = 'https://api.stripe.com/v1/payment_intents';
                this.defaults.STRIPE_CONFIRM_PAYMENT_INTENTS_URL =
                    'https://api.stripe.com/v1/payment_intents/${paymentIntentId}/confirm';
                this.defaults.STRIPE_CREATE_CUSTOMER_URL = 'https://api.stripe.com/v1/customers';
                this.defaults.STRIPE_CREATE_PAYMENT_METHOD_URL = 'https://api.stripe.com/v1/payment_methods';
                this.defaults.DATA_CENTER_NAME = 'us-central1';
                this.departments.SALES = '27'; // 3000 Sales
                this.departments.FINANCE_AND_ACCOUNTING = '2'; //1300 Accounting & Finance

                this.subscriptionTerms.ONE_WEEK = '3'; //(TODO: missing in Production)
                // this.subscriptionTerms.SEVEN_DAYS = ''; (TODO: missing in Production)
                this.subscriptionTerms.CUSTOM_TERM = '-102'; // Custom Term
                this.subscriptionTerms.EVERGREEN_TERM = '-101'; // evergreen Term
                this.subscriptionTerms.EVERGREEN_YEARLY = '2'; // Evergreen Yearly
                this.subscriptionTerms.MONTHLY = '1'; // Monthly
                this.communications.SEND_SUBSCRIPTION_COMMUNICATION_TO_SALES_MGR = 'F'; // (TODO)
                this.communications.EMAIL_DAYS_BEFORE_SUBSCRIPTION_EXPIRATION_REMINDER = '7'; // (TODO)
                this.communications.WPE_CUSTOMER_INVOICE_EMAIL_TEMPLATE_ID = '2';
                this.communications.WPE_CUSTOMER_INVOICE_EMAIL_AUTHOR_ID = '2450095';
                this.communications.WPE_CASH_APPLICATION_SUMMARY_EMAIL_RECIPIENTS = 'ns-stripe-imports@wpengine.com'; // Email Address //Employee internal ids who will receive this message
                this.communications.WPE_CUSTOMER_SALES_ORDER_EMAIL_TEMPLATE_ID = '210';
                this.communications.WPE_CUSTOMER_FAILED_PAYMENT_TEMPLATE_ID = '211';
                this.communications.WPE_CUSTOMER_FAILED_SIGNUP_PAYMENT_TEMPLATE_ID = '212';
                this.communications.GENERIC_AUTH_CUSTOMER_ERROR_MESSAGE =
                    'We experienced a technical issue charging your card. ' +
                    'This does not mean your card was declined. Please attempt your transaction again.';

                this.communications.WPE_CUSTOMER_MISSING_PAYMENT_INSTRUMENT_TEMPLATE_ID = '';

                this.communications.GENERIC_CUSTOMER_PAYMENT_FAILED_MESSAGE =
                    'We were unable to process your payment. Please reach out to our billing department so they can help with resolution.';
                this.PAYMENT_PROCESSOR_AUTHENTICATION_ERRORS = [];

                // this.employees.BSG = ''; (TODO: cant find this)
                this.o2c.DAYS_BEFORE_SPECIAL_PROJECT_EXPIRES = 1;
                this.o2c.CONTACT_EMAIL = 'order-entry@wpengine.com'; // Email address from NSDEV-1866
                this.planTypes.UPGRADE = 2; // Upgraded Subscription
                this.planTypes.DOWNGRADE = 3; // Downgrade Subscription
                this.employeeIds.JASON = '26106752'; // Jason Claxton
                this.employeeIds.DAVID = '29388888'; // David Papismedov
                this.employeeIds.BLAKE = '27270706'; // Blake Versiga
                this.employeeIds.VLAD = ''; // Vlad Kononiaka';
                this.JPMC.CHARGEBACKS = '17641910'; // Chargebacks
                this.JPMC.CHECKS = '17641911'; // Checks
                this.JPMC.PROCESSED_CHARGEBACKS = '17641914'; // Processed Chargebacks
                this.JPMC.PROCESSED_CHECKS = '17641915'; // Processed Checks
                this.JPMC.PROCESSED_WIRES = '17641916'; // Processed Wires
                this.JPMC.WIRES = '17641912'; // Wires
                this.JPMC.EXCEPTIONREPORTS = '17641917'; // Exception Reports
                this.SHARE_A_SALE.MERCHANT_ID = '';
                this.SHARE_A_SALE.TOKEN = '';
                this.SHARE_A_SALE.SECRET = '';
                this.SHARE_A_SALE.VERSION = '';
                this.SHARE_A_SALE.BASE_URL = '';
                this.SHARE_A_SALE.SPECIAL_ARRANGEMENTS = [
                    { id: '593138', rate: '200' }, // Nick Reese
                    { id: '164203', rate: '200' }, // Lee Chow Chung
                    { id: '589286', rate: '200' }, // Brian Kraft
                    { id: '422250', rate: '250' } // Sayed (wpbeginner)
                ];
                this.SHARE_A_SALE.AFFILIATE_COMMISION_DAYS = 60;
                this.CONTACT_ROLE.PRIMARY_ID = -10; // Primary Contact
                this.CONTACT_ROLE.BILLING_ID = 1; // Billing Contact
                this.CONTACT_ROLE.PAYMENT_INSTRUMENT_ID = 2; // Payment Instrument Contact
                this.CLASSIC_REVREC.SERVICE_ITEM_FOR_ACCOUNTING = '656181'; //Service Item For Accounting

                this.CUSTOMER_STATUS.CLOSED_WON = '13'; // Customer-Closed Won
                this.CUSTOMER_STATUS.LOST_CUSTOMER = '16'; // Customer-Lost Customer
                this.CUSTOMER_STATUS.RENEWAL = '15'; // CUSTOMER-Renewal
                this.CHARGEBACK_STATES.CREATED = '1'; // created
                this.CHARGEBACK_STATES.EVIDENCE_SUBMITTED = '2'; // EVIDENCE_SUBMITTED
                this.CHARGEBACK_STATES.NEEDS_MORE_INFORMATION = '3'; // Need more information
                this.CHARGEBACK_STATES.WON = '4'; // Won
                this.CHARGEBACK_STATES.LOST = '5'; // Lost
                this.CHARGEBACK_STATES.CLOSED = '6'; // CLOSED
                this.CHARGE_STATUS.ONETIME = '1'; // ONETIME
                this.CHARGE_STATUS.RECURRING = '2'; // RECURRING
                this.CHARGE_STATUS.USAGE = '3'; // USAGE
                this.TAX_AGENCY.AVALARA = '29625538'; // AVALARA
                this.TAX_CODES.AVATAX = '652379'; // AVATAX
                this.TAX_CODES.AVATAX_CAN = ''; //TAX Group Avatax - Can
                this.TAX_CODES.NONTAXABLE = '-7'; //TAX Non-Taxable
                this.TAX_CODES.UNDEF_CAN = '';
                this.JPMC_SFTP.HOST_KEY = '';
                this.JPMC_SFTP.URL = ''; // 'netconnectbatch1.chasepaymentech.net'; ****JC 1/25****
                this.JPMC_SFTP.NETSUITE_KEY_ID = ''; // 'custkey_wpe_jpmc_sftp'; ****JC 1/25****
                this.JPMC_SFTP.DOWNLOADED_FILE_FOLDER = ''; // '20052851'; // JPMC_SFTP.DOWNLOADED_FILE_FOLDER ****JC 1/25****
                this.JPMC_SFTP.CSV_FILE_FOLDER = '20271883'; // JPMC_SFTP.CSV
                this.JPMC_SFTP.CSV_PROCESSED_FILE_FOLDER = '20271884'; // JPMC_SFTP.CSV.PROCESSED
                this.JPMC_SFTP.SFTP_USERNAME = 'SPQMKJT7'; // SFTP Username
                this.JPMC_SFTP.SFTP_PASSWORD = '';
                this.JPMC_SFTP.PORT = 22;
                this.AMEX_SFTP.URL = ''; //'fsgateway.americanexpress.com'; ****JC 1/25****
                this.AMEX_SFTP.DOWNLOADED_FILE_FOLDER = '20695039'; // AMEX_SFTP
                this.AMEX_SFTP.CSV_PROCESSED_FILE_FOLDER = '20695040'; // AMEX_SFTP.PROCESSED
                this.AMEX_SFTP.PORT = 22;
                this.CUSTOMER_CATEGORY.AGENCY = '';
                this.CUSTOMER_CATEGORY.AWS_MARKETPLACE = '';
                this.CUSTOMER_CATEGORY.EMPLOYEE = '';
                this.CUSTOMER_CATEGORY.ENTERPRISE_WHITE_GLOVE = '';
                this.CUSTOMER_CATEGORY.SMB = '';
                this.CUSTOMER_CATEGORY.STANDARD = '';
                this.FILE_CABINET.CONTACTS_UPLOAD_FOLDER_ID = '20453408'; // File Cabinet > User Documents > Contacts
                this.FILE_CABINET.CONTACTS_PROCESSED_FOLDER_ID = '20453409'; // File Cabinet > User Documents > Contacts > Processed
                this.FILE_CABINET.USER_DOCUMENTS_FOLDER = 23256797;
                this.FILE_CABINET.CUSTOMER_SUBSCRIPTION_PROFILES = 24002217;
                this.UPGRADE_DOWNGRADE_HOLD_MUSIC.forTheLoveOfMoneyUrl =
                    'https://3980483.app.netsuite.com/core/media/media.nl?id=21694168&c=3980483&h=oaAwjtp9VwiCr_5MOZFqXEhWFfgjUWYH3guG8VxaDLKhBHrg&_xt=.mp3';
                this.UPGRADE_DOWNGRADE_HOLD_MUSIC.iNeedADollarUrl =
                    'https://3980483.app.netsuite.com/core/media/media.nl?id=21694165&c=3980483&h=t3FIgHZOr0vQdv0ub78uzQQFur7NPlZQp0wXSp-JpggE25LB&_xt=.mp3';
                this.UPGRADE_DOWNGRADE_HOLD_MUSIC.moneyUrl =
                    'https://3980483.app.netsuite.com/core/media/media.nl?id=21694167&c=3980483&h=WPrO3sLCIud6qcOXgD4GQ0FPZjA23Dp9sY7tnOm37tTcSQjf&_xt=.mp3';
                this.RECURRENCE.MONTHLY = '1';
                this.RECURRENCE.ANNUALLY = '2';
                //this.RECURRENCE.QUARTERLY = '';
                this.TAX_GROUPS.AVATAX_CAN = '';
                this.TAX_GROUPS.AVATAX_CAN_BC = '';
                this.TAX_GROUPS.CA_PST_BC = '759161';
                this.TAX_GROUPS.AVATAX_CAN_QC = '';
                this.TAX_GROUPS.AVATAX_CAN_SK = '';
                this.TAX_GROUPS.CA_PST_SK = '759164';
                this.TAX_GROUPS.UNDEF_CA = '789199'; // UNDEF-CAN
                this.TAX_GROUPS.UNDEF_CAN = '789199'; // UNDEF-CAN
                this.TAX_GROUPS.NONTAXABLE = '759156'; // CA-Zero
                this.NSDEV_GROUP = '32056790';
                this.SALES_ORDER_DISCOUNT_DESCRIPTION_ITEM = '796203';
                this.FILE_CABINET.WORKDAY_FOLDER_ID = '17636408';
                this.ADD_ON_PRICE_RECURRENCE.MONTHLY = '1';
                this.ADD_ON_PRICE_RECURRENCE.YEARLY = '2';
                this.ADD_ON_PRICE_RECURRENCE.ANNUALLY = '101';
                this.ADD_ON_PRICE_RECURRENCE.QUARTERLY = '102';
                this.JE_APPROVER.CHARGEBACKS = 29452103; // Jennifer Foster  22656107; // Rachel LaVelle
                this.ATE_INTEGRATION_AGENCY_ID_URL = ''; //'https://wpe-one-agency.wpengine.com/api/v1/conversion/create'; ****JC 1/25****
                this.ATE_INTEGRATION_AGENCY_ID_TOKEN = '';
                this.GOOD_FAITH_CREDITS.GOOD_FAITH_CREDIT_BILLING = '3139';
                this.GOOD_FAITH_CREDITS.GOOD_FAITH_CREDIT_BILLING_FOREIGN = '355817';
                this.PROMOTION_STATUS.ACTIVE = '1';
                this.PROMOTION_STATUS.INACTIVE = '2';
                this.PROMOTION_STATUS.EXPIRED = '3';
                this.SUBSCRIPTION_PLAN.SERVER_TYPE_SHARED = '1';
                this.SUBSCRIPTION_PLAN.SERVER_TYPE_DEDICATED = '2';
                this.PAYMENT_OPTIONS.CASH = '1';
                this.PAYMENT_OPTIONS.CHECK = '2';
                this.PAYMENT_OPTIONS.WIRE_TRANSFER = '4641205';
                this.CHANGE_ORDER_REASON.NEW_SUBSCRIPTION = '1';
                this.CHANGE_ORDER_REASON.UPGRADED_SUBSCRIPTION = '2';
                this.CHANGE_ORDER_REASON.DOWNGRADED_SUBSCRIPTION = '3';
                this.CHANGE_ORDER_REASON.PROJECT_START = '4';
                this.CHANGE_ORDER_REASON.PROJECT_END = '5';
                this.CHANGE_ORDER_REASON.UNPAID = '6';
                this.CHANGE_ORDER_REASON.BAD_DEBT = '7';
                this.CHANGE_ORDER_REASON.BAD_DEBT_PAID = '8';
                this.CHANGE_ORDER_REASON.ADD_ON_MODIFICATION = '';
                this.CHANGE_ORDER_REASON.CUSTOMER_TERMINATION = '';
                this.MIGRATION_UPDATE_URL = '';
                this.MIGRATION_UPDATE_EMAIL_TEMPLATE = '';
                this.MIGRATION_PROMOTION_TEMPLATE = '';
                this.PAYMENT_METHODS.STRIPE = 0;
                this.PAYMENT_METHODS.CASH = 1; // Cash
                this.PAYMENT_METHODS.CHECK = 2; // Check
                this.PAYMENT_METHODS.WIRE_TRANSFER = 0; // Wire Transfer
                this.PAYMENT_OPTIONS.STRIPE = 0;
                this.DUMMY_ITEM_FOR_CLOSING_SALES_ORDER = '';
            } else {
                this.defaults.DEFAULT_ENVIRONMENT = 'Production';
                this.defaults.DEFAULT_SUBSIDIARY = '1'; // WPE
                this.defaults.FLYWHEEL_SUBSIDIARY = '9'; // Flywheel
                this.defaults.DEFAULT_LOCATION = '1'; // Austin, TX - Downtown
                this.defaults.DEFAULT_DEPARTMENT = '44'; // 9999 Balance Sheet
                this.defaults.DEFAULT_CURRENCY = '1'; // USD
                this.defaults.DEFAULT_CURRENCY_LIST = new Map([
                    ['1', { INTERNAL_ID: '1', ISO_CODE: 'USD', NAME: 'USA', SYMBOL: '$' }],
                    ['2', { INTERNAL_ID: '2', ISO_CODE: 'GBP', NAME: 'British pound', SYMBOL: '£' }],
                    ['3', { INTERNAL_ID: '3', ISO_CODE: 'CAD', NAME: 'Canadian Dollar', SYMBOL: '$' }],
                    ['4', { INTERNAL_ID: '4', ISO_CODE: 'EUR', NAME: 'Euro', SYMBOL: '€' }],
                    ['5', { INTERNAL_ID: '5', ISO_CODE: 'SEK', NAME: 'Swedish Krona', SYMBOL: 'kr' }],
                    ['6', { INTERNAL_ID: '6', ISO_CODE: 'AUD', NAME: 'Australian Dollar', SYMBOL: '$' }],
                    ['7', { INTERNAL_ID: '7', ISO_CODE: 'ZAR', NAME: 'South African Rand', SYMBOL: '' }],
                    ['8', { INTERNAL_ID: '8', ISO_CODE: 'PLN', NAME: 'Polish zloty', SYMBOL: '' }],
                    ['9', { INTERNAL_ID: '9', ISO_CODE: 'SGD', NAME: 'Singapore', SYMBOL: 'S$' }],
                    ['10', { INTERNAL_ID: '10', ISO_CODE: 'NOK', NAME: 'Norwegian Krone', SYMBOL: 'kr' }],
                    ['11', { INTERNAL_ID: '11', ISO_CODE: 'INR', NAME: 'Indian Rupee', SYMBOL: '' }],
                    ['USD', { INTERNAL_ID: '1', ISO_CODE: 'USD', NAME: 'USA', SYMBOL: '$' }],
                    ['GBP', { INTERNAL_ID: '2', ISO_CODE: 'GBP', NAME: 'British pound', SYMBOL: '£' }],
                    ['CAD', { INTERNAL_ID: '3', ISO_CODE: 'CAD', NAME: 'Canadian Dollar', SYMBOL: '$' }],
                    ['EUR', { INTERNAL_ID: '4', ISO_CODE: 'EUR', NAME: 'Euro', SYMBOL: '€' }],
                    ['SEK', { INTERNAL_ID: '5', ISO_CODE: 'SEK', NAME: 'Swedish Krona', SYMBOL: 'kr' }],
                    ['AUD', { INTERNAL_ID: '6', ISO_CODE: 'AUD', NAME: 'Australian Dollar', SYMBOL: '$' }],
                    ['ZAR', { INTERNAL_ID: '7', ISO_CODE: 'ZAR', NAME: 'South African Rand', SYMBOL: 'R' }],
                    ['PLN', { INTERNAL_ID: '8', ISO_CODE: 'PLN', NAME: 'Polish zloty', SYMBOL: '' }],
                    ['SGD', { INTERNAL_ID: '9', ISO_CODE: 'SGD', NAME: 'Singapore', SYMBOL: 'S$' }],
                    ['NOK', { INTERNAL_ID: '10', ISO_CODE: 'NOK', NAME: 'Norwegian Krone', SYMBOL: 'kr' }],
                    ['INR', { INTERNAL_ID: '11', ISO_CODE: 'INR', NAME: 'Indian Rupee', SYMBOL: 'R' }]
                ]);
                this.defaults.DEFAULT_CURRENCY_STRING = 'USD';
                this.defaults.DEFAULT_BILLING_ACCOUNT_SCHEDULE = '1'; // Monthly Anniversary Bill Date
                this.defaults.DEFAULT_SUBSCRIPTION_INITIAL_TERM = '1'; // Monthly
                this.defaults.DEFAULT_BAD_DEBT_ACCOUNT_ID = '479'; // EXPENSES : OTHER CHARGES : Bad Debt
                this.defaults.BAD_DEBT_DIRECT_POSTING_ITEM = '655878'; //Bad-Debt-Direct-Posting
                this.defaults.BAD_DEBT_ADJUSTMENT_ITEM = '5033'; // Bad Debt Adjustment
                this.defaults.DEFERRED_REVENUE_SHARED_PLANS_ITEM = '655979'; //Deferred-Revenue-Shared-Plans
                this.defaults.WIRE_TRANSFER_BANK_FEES_DIRECT_POSTING_ITEM = '655877'; //Wire-Transfer-Fees-Direct-Posting
                this.defaults.CHARGEBACK_DIRECT_POSTING_ITEM = '655980'; // Chargeback-Direct-Posting
                this.defaults.VENDOR_EMPLOYEE.DEFAULT_SUBSCRIPTION_FREQUENCY = 'monthly';
                this.defaults.VENDOR_EMPLOYEE.DEFAULT_SUBSCRIPTION_FAMILY_PLAN_ID = '7'; // Employee Comp
                this.defaults.VENDOR_EMPLOYEE.DEFAULT_SUBSCRIPTION_PLAN_ID = '496578'; // Employee Comped
                this.defaults.DEFAULT_CUSTOMER_PUB_SUB_TOPIC_URL =
                    'https://pubsub.googleapis.com/v1/projects/billing-systems/topics/netsuite-customers-prod:publish?access_token=';
                this.defaults.DEFAULT_SUBSCRIPTION_PUB_SUB_TOPIC_URL =
                    'https://pubsub.googleapis.com/v1/projects/wpe-entitlements-prod/topics/netsuite-subscriptions-production:publish?access_token=';
                this.defaults.DEFAULT_CUSTOMER_MIGRATION_PUB_SUB_TOPIC_URL =
                    'https://pubsub.googleapis.com/v1/projects/wpe-entitlements-prod/topics/migrations-production:publish?access_token=';
                this.defaults.DEFAULT_PUB_SUB_GOOGLE_TOKEN_RECORD_ID = 1;
                this.defaults.DEFAULT_CUSTOMER_CATEGORY_STANDARD_ID = 6;
                this.defaults.PRIMARY_CONTACT_ID = -10; // Primary Contact
                this.defaults.BILLING_CONTACT_ID = 1; // Billing Contact
                this.defaults.DEFAULT_MAX_DAYS_WITH_UNPAID_BALANCE = '16';
                this.defaults.DEFAULT_MAX_DAYS_BEFORE_MOVE_BAD_DEBT_TO_GL = '28';
                // this.defaults.DEFAULT_COUPON_REVREC_RULE = '';
                this.defaults.SEND_CUSTOMER_EMAIL_ON_PAYMENT_FAILURE = true;
                this.defaults.DEFAULT_CUSTOMER_CATEGORY_EMPLOYEE_ID = 3; // Employee
                this.SLACK_MESSAGE.ENABLE_NSDEV = true;
                this.SLACK_MESSAGE.ENABLE_NETSUITE_ADMINS = true;
                this.SLACK_MESSAGE.ENABLE_NETSUITE_ERRORS = true;
                this.SLACK_MESSAGE.ENABLE_MIGRATION_ERROR = true;
                this.defaults.COUNTRY_INVOICE_DATA = new Map([
                    [
                        'AT',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Austria',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'BE',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Belgium',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'AU',
                        {
                            VAT_TAX_ID: 'ARN ID #: 300009029957',
                            COUNTRY_NAME: 'Australia',
                            COUNTRY_CURRENCY_CODE: 'AUD',
                            COUNTRY_CURRENCY_SYMBOL: 'A$',
                            VAT_TAX_ID_TYPE_NAME: 'ARN ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'GST',
                            INVOICE_DOCUMENT_NAME: 'TAX INVOICE',
                            REGION: 'APAC'
                        }
                    ],
                    [
                        'BG',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Bulgaria',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'HR',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Croatia',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'CY',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Cyprus',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'CZ',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Czech Republic',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'DK',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Denmark',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'EE',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Estonia',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'FI',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Finland',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'FR',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'France',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'DE',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Germany',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'GR',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Greece',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'HU',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Hungary',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'IE',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Ireland',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'IT',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Italy',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'LV',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Latvia',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'LT',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Lithuania',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'LU',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Luxembourg',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'MT',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Malta',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'NL',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Netherlands',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'PL',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Poland',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'RO',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Romania',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'SK',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Slovakia',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'SI',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Slovenia',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'ES',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Spain',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'SE',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Sweden',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'PT',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Portugal',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'GB',
                        {
                            VAT_TAX_ID: 'VAT ID #: 372577175',
                            COUNTRY_NAME: 'United Kingdom',
                            COUNTRY_CURRENCY_CODE: 'GBP',
                            COUNTRY_CURRENCY_SYMBOL: '£',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'SK',
                        {
                            VAT_TAX_ID: 'VAT ID #: EU372021198',
                            COUNTRY_NAME: 'Slovakia',
                            COUNTRY_CURRENCY_CODE: 'EUR',
                            COUNTRY_CURRENCY_SYMBOL: '€',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'SG',
                        {
                            VAT_TAX_ID: 'GST Reg No ID #: M90373124E',
                            COUNTRY_NAME: 'Singapore',
                            COUNTRY_CURRENCY_CODE: 'SGD',
                            COUNTRY_CURRENCY_SYMBOL: 'S$',
                            VAT_TAX_ID_TYPE_NAME: 'GST Reg No ID # :',
                            COUNTRY_TAX_LINE_ITEM: 'GST',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'APAC'
                        }
                    ],
                    [
                        'US',
                        {
                            VAT_TAX_ID: 'Tax ID #: 27-3155665',
                            COUNTRY_NAME: 'United States',
                            COUNTRY_CURRENCY_CODE: 'USD',
                            COUNTRY_CURRENCY_SYMBOL: '$',
                            VAT_TAX_ID_TYPE_NAME: 'Tax ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'Sales Tax',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'NA'
                        }
                    ],
                    [
                        'IN',
                        {
                            VAT_TAX_ID: 'GSTIN #: 9921USA29001OSS',
                            COUNTRY_NAME: 'India',
                            COUNTRY_CURRENCY_CODE: 'INR',
                            COUNTRY_CURRENCY_SYMBOL: '₹',
                            VAT_TAX_ID_TYPE_NAME: 'GSTIN #:',
                            COUNTRY_TAX_LINE_ITEM: 'IGST',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'APAC'
                        }
                    ],
                    [
                        'ZA',
                        {
                            VAT_TAX_ID: 'VAT ID #: 4440284588',
                            COUNTRY_NAME: 'South Africa',
                            COUNTRY_CURRENCY_CODE: 'ZAR',
                            COUNTRY_CURRENCY_SYMBOL: 'R',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'NO',
                        {
                            VAT_TAX_ID: 'VAT ID #: 2045656',
                            COUNTRY_NAME: 'Norway',
                            COUNTRY_CURRENCY_CODE: 'NOK',
                            COUNTRY_CURRENCY_SYMBOL: 'kr',
                            VAT_TAX_ID_TYPE_NAME: 'VAT ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'VAT',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ],
                    [
                        'CA',
                        {
                            VAT_TAX_ID: 'Tax ID #: 27-3155665',
                            COUNTRY_NAME: 'Canada',
                            COUNTRY_CURRENCY_CODE: 'USD',
                            COUNTRY_CURRENCY_SYMBOL: '$',
                            VAT_TAX_ID_TYPE_NAME: 'Tax ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'Sales Tax',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'NA'
                        }
                    ],
                    [
                        'RU',
                        {
                            VAT_TAX_ID: 'Tax ID #: 27-3155665',
                            COUNTRY_NAME: 'Canada',
                            COUNTRY_CURRENCY_CODE: 'USD',
                            COUNTRY_CURRENCY_SYMBOL: '$',
                            VAT_TAX_ID_TYPE_NAME: 'Tax ID #:',
                            COUNTRY_TAX_LINE_ITEM: 'Sales Tax',
                            INVOICE_DOCUMENT_NAME: 'INVOICE',
                            REGION: 'EMEA'
                        }
                    ]
                ]);
                this.defaults.VENDOR_CATEGORY_EMPLOYEE = '5'; // Employee
                this.defaults.VENDOR_CATEGORY_CONTRACTOR = '49'; // Contractor
                this.defaults.VENDOR_CATEGORY_CONTINGENT_WORKER = '50'; // Contingent Worker
                this.defaults.PAY_INVOICE_DEPLOYMENT_ID = 14559;
                // this.defaults.DISCOUNTS.DISCOUNT_ITEM = '653676'; // Discount Item For Accounting
                this.defaults.GL_ACCOUNTS.UNDEPOSITED_FUNDS = '116'; // Undeposited Funds
                this.defaults.GL_ACCOUNTS.AR_ACCOUNT = '338'; // Stripe
                this.defaults.GL_ACCOUNTS.AR_ACCOUNT_JPMC = '1985'; // JPMC
                this.defaults.GL_ACCOUNTS.DEFERRED_REVENUE_COUPONS = '1857'; // Deferred Revenue Coupons
                this.defaults.GL_ACCOUNTS.REVENUE_COUPONS = '1858'; // Revenue Coupons
                this.defaults.GL_ACCOUNTS.CASH_SQUARE_1_CHECKING = '334'; // Square 1 Checking
                this.defaults.GL_ACCOUNTS.CASH_JPMC_OPERATING_ACCOUNT = '1683'; // JPMC Operating Account
                this.defaults.SHORT_TERM_TAX_LIABILITY = '1871'; // 25102 SHORT-TERM TAX LIABILITY : Sales Tax
                this.defaults.TAXES_SALES_USE_TAX = '486'; // 70101 TAXES : Sales/Use Tax
                this.defaults.GL_ACCOUNTS.CASH_JPMC_FLYWHEEL_OPERATING_ACCOUNT = '1856'; // JPMC FW Operating Account
                this.defaults.PAYMENT_SOURCE_STRIPE = 'Stripe';
                this.defaults.PAYMENT_SOURCE_CYBERSOURCE = 'Cybersource';
                this.defaults.PAYMENT_INSTRUMENT_TOKEN_METHOD_ID = '10'; // Payment Card Token
                this.defaults.PAYMENT_INSTRUMENT_TOKEN_FAMILY_ID = '1'; // Cybersource
                this.defaults.PAYMENT_INSTRUMENT_STRIPE_PAYMENT_CARD_TOKEN_METHOD_ID = '22';
                this.defaults.PAYMENT_INSTRUMENT_STRIPE_DUMMY_GATEWAY_TOKEN_FAMILY_ID = '12';
                this.defaults.DEFAULT_CUSTOMER_TERM_ON_RECEIPT = '4'; // ON Receipt
                this.defaults.DEFAULT_CUSTOMER_TERM_ON_RECEIPT_3DS = '12'; // On Receipt 3DS
                this.defaults.DEFAULT_CUSTOMER_TERM_NET_30 = '2';
                this.defaults.DEFAULT_CUSTOMER_AWS_TERM = '11'; //AWS
                this.defaults.GLOBAL_INGRESS_BETA_ITEM = '365467'; //global-ingress-beta
                this.defaults.PAYMENT_DAYS_TO_RETRY = [2, 4, 6, 8, 10, 12, 14];
                this.defaults.BILLING_EMAIL = 'https://payments.wpengine.com/?sales_order=';
                this.defaults.SIGNUP_LINK = 'https://wpengine.com/plans/';
                this.defaults.WPE_PROMOTION_DETAIL_RECTYPE = '3062';
                this.defaults.WORKDAY_RESTLET_USER = '27088766';
                this.defaults.HOST_KEY_TOOL_URL = 'https://ursuscode.com/tools/sshkeyscan.php?url=';
                this.defaults.BUI_ACCOUNT_LINK = 'https://my.wpengine.com/admin/billing/accounts/';
                this.defaults.STRIPE_URL = 'https://api.stripe.com/v1/payouts?status=paid&created%5Bgt%5D=';
                this.defaults.STRIPE_BALANCE_TRANSACTION_URL =
                    'https://api.stripe.com/v1/balance_transactions?limit=100&payout=';
                this.defaults.STRIPE_CHARGES_URL = 'https://api.stripe.com/v1/charges/';
                this.defaults.STRIPE_REFUNDS_URL = 'https://api.stripe.com/v1/refunds/';
                this.defaults.STRIPE_REFUNDS_CHARGE_URL = 'https://api.stripe.com/v1/refunds?charge=';
                this.defaults.STRIPE_DISPUTE_CHARGES_URL = 'https://api.stripe.com/v1/disputes?charge=';
                this.defaults.STRIPE_DISPUTE_URL = 'https://api.stripe.com/v1/disputes/';
                this.defaults.STRIPE_CUSTOMERS_URL = 'https://api.stripe.com/v1/customers/';
                this.defaults.STRIPE_PAYMENT_INTENTS_URL = 'https://api.stripe.com/v1/payment_intents';
                this.defaults.STRIPE_CONFIRM_PAYMENT_INTENTS_URL =
                    'https://api.stripe.com/v1/payment_intents/${paymentIntentId}/confirm';
                this.defaults.STRIPE_CREATE_CUSTOMER_URL = 'https://api.stripe.com/v1/customers';
                this.defaults.STRIPE_CREATE_PAYMENT_METHOD_URL = 'https://api.stripe.com/v1/payment_methods';
                this.defaults.DATA_CENTER_NAME = 'us-central1';
                this.departments.SALES = '27'; // 3000 Sales
                this.departments.FINANCE_AND_ACCOUNTING = '2'; //1300 Accounting & Finance

                this.subscriptionTerms.ONE_WEEK = '3'; //(TODO: missing in Production)
                // this.subscriptionTerms.SEVEN_DAYS = ''; (TODO: missing in Production)
                this.subscriptionTerms.CUSTOM_TERM = '-102'; // Custom Term
                this.subscriptionTerms.EVERGREEN_TERM = '-101'; // evergreen Term
                this.subscriptionTerms.EVERGREEN_YEARLY = '2'; // Evergreen Yearly
                this.subscriptionTerms.MONTHLY = '1'; // Monthly
                this.communications.SEND_SUBSCRIPTION_COMMUNICATION_TO_SALES_MGR = 'F'; // (TODO)
                this.communications.EMAIL_DAYS_BEFORE_SUBSCRIPTION_EXPIRATION_REMINDER = '7'; // (TODO)
                this.communications.WPE_CUSTOMER_INVOICE_EMAIL_TEMPLATE_ID = '2';
                this.communications.WPE_CUSTOMER_INVOICE_EMAIL_AUTHOR_ID = '2450095';
                this.communications.WPE_CASH_APPLICATION_SUMMARY_EMAIL_RECIPIENTS = 'ns-stripe-imports@wpengine.com'; // Email Address //Employee internal ids who will receive this message
                this.communications.WPE_CUSTOMER_SALES_ORDER_EMAIL_TEMPLATE_ID = '210';
                this.communications.WPE_CUSTOMER_FAILED_PAYMENT_TEMPLATE_ID = '211';
                this.communications.WPE_CUSTOMER_FAILED_SIGNUP_PAYMENT_TEMPLATE_ID = '212';
                this.communications.GENERIC_AUTH_CUSTOMER_ERROR_MESSAGE =
                    'We experienced a technical issue charging your card. ' +
                    'This does not mean your card was declined. Please attempt your transaction again.';

                this.communications.WPE_CUSTOMER_MISSING_PAYMENT_INSTRUMENT_TEMPLATE_ID = '217';
                this.communications.GENERIC_CUSTOMER_PAYMENT_FAILED_MESSAGE =
                    'We were unable to process your payment. Please reach out to our billing department so they can help with resolution.';
                this.PAYMENT_PROCESSOR_AUTHENTICATION_ERRORS = [];
                // this.employees.BSG = ''; (TODO: cant find this)
                this.o2c.DAYS_BEFORE_SPECIAL_PROJECT_EXPIRES = 1;
                this.o2c.CONTACT_EMAIL = 'order-entry@wpengine.com'; // Email address from NSDEV-1866
                this.planTypes.UPGRADE = 2; // Upgraded Subscription
                this.planTypes.DOWNGRADE = 3; // Downgrade Subscription
                this.employeeIds.JASON = '26106752'; // Jason Claxton
                this.employeeIds.DAVID = '29388888'; // David Papismedov
                this.employeeIds.BLAKE = '27270706'; // Blake Versiga
                this.employeeIds.VLAD = ''; // Vlad Kononiaka';
                this.JPMC.CHARGEBACKS = '17641910'; // Chargebacks
                this.JPMC.CHECKS = '17641911'; // Checks
                this.JPMC.PROCESSED_CHARGEBACKS = '17641914'; // Processed Chargebacks
                this.JPMC.PROCESSED_CHECKS = '17641915'; // Processed Checks
                this.JPMC.PROCESSED_WIRES = '17641916'; // Processed Wires
                this.JPMC.WIRES = '17641912'; // Wires
                this.JPMC.EXCEPTIONREPORTS = '17641917'; // Exception Reports
                this.SHARE_A_SALE.MERCHANT_ID = '41388';
                this.SHARE_A_SALE.TOKEN = 'OOr1ia6v2DBjjo5m';
                this.SHARE_A_SALE.SECRET = 'UDm1fx1o7HPspa9gMEg2uq3d4FYjqh2v';
                this.SHARE_A_SALE.VERSION = '1.4';
                this.SHARE_A_SALE.BASE_URL = 'https://shareasale.com/w.cfm?merchantId=';
                this.SHARE_A_SALE.SPECIAL_ARRANGEMENTS = [
                    { id: '593138', rate: '200' }, // Nick Reese
                    { id: '164203', rate: '200' }, // Lee Chow Chung
                    { id: '589286', rate: '200' }, // Brian Kraft
                    { id: '422250', rate: '250' } // Sayed (wpbeginner)
                ];
                this.SHARE_A_SALE.AFFILIATE_COMMISION_DAYS = 60;
                this.CONTACT_ROLE.PRIMARY_ID = -10; // Primary Contact
                this.CONTACT_ROLE.BILLING_ID = 1; // Billing Contact
                this.CONTACT_ROLE.PAYMENT_INSTRUMENT_ID = 2; // Payment Instrument Contact
                this.CLASSIC_REVREC.SERVICE_ITEM_FOR_ACCOUNTING = '656181'; //Service Item For Accounting

                this.CUSTOMER_STATUS.CLOSED_WON = '13'; // Customer-Closed Won
                this.CUSTOMER_STATUS.LOST_CUSTOMER = '16'; // Customer-Lost Customer
                this.CUSTOMER_STATUS.RENEWAL = '15'; // CUSTOMER-Renewal
                this.CHARGEBACK_STATES.CREATED = '1'; // created
                this.CHARGEBACK_STATES.EVIDENCE_SUBMITTED = '2'; // EVIDENCE_SUBMITTED
                this.CHARGEBACK_STATES.NEEDS_MORE_INFORMATION = '3'; // Need more information
                this.CHARGEBACK_STATES.WON = '4'; // Won
                this.CHARGEBACK_STATES.LOST = '5'; // Lost
                this.CHARGEBACK_STATES.CLOSED = '6'; // CLOSED
                this.CHARGE_STATUS.ONETIME = '1'; // ONETIME
                this.CHARGE_STATUS.RECURRING = '2'; // RECURRING
                this.CHARGE_STATUS.USAGE = '3'; // USAGE
                this.TAX_AGENCY.AVALARA = '29625538'; // AVALARA
                this.TAX_CODES.AVATAX = '652379'; // AVATAX
                this.TAX_CODES.AVATAX_CAN = ''; //TAX Group Avatax - Can
                this.TAX_CODES.NONTAXABLE = '-7'; //TAX Non-Taxable
                this.TAX_CODES.UNDEF_CAN = '';
                this.JPMC_SFTP.HOST_KEY = '';
                this.JPMC_SFTP.URL = 'netconnectbatch1.chasepaymentech.net';
                this.JPMC_SFTP.NETSUITE_KEY_ID = 'custkey_wpe_jpmc_sftp';
                this.JPMC_SFTP.DOWNLOADED_FILE_FOLDER = '20052851'; // JPMC_SFTP.DOWNLOADED_FILE_FOLDER
                this.JPMC_SFTP.CSV_FILE_FOLDER = '20271883'; // JPMC_SFTP.CSV
                this.JPMC_SFTP.CSV_PROCESSED_FILE_FOLDER = '20271884'; // JPMC_SFTP.CSV.PROCESSED
                this.JPMC_SFTP.SFTP_USERNAME = 'SPQMKJT7'; // SFTP Username
                this.JPMC_SFTP.SFTP_PASSWORD = '';
                this.JPMC_SFTP.PORT = 22;
                this.AMEX_SFTP.URL = 'fsgateway.americanexpress.com';
                this.AMEX_SFTP.DOWNLOADED_FILE_FOLDER = '20695039'; // AMEX_SFTP
                this.AMEX_SFTP.CSV_PROCESSED_FILE_FOLDER = '20695040'; // AMEX_SFTP.PROCESSED
                this.AMEX_SFTP.PORT = 22;
                this.CUSTOMER_CATEGORY.AGENCY = '';
                this.CUSTOMER_CATEGORY.AWS_MARKETPLACE = '';
                this.CUSTOMER_CATEGORY.EMPLOYEE = '3';
                this.CUSTOMER_CATEGORY.ENTERPRISE_WHITE_GLOVE = '';
                this.CUSTOMER_CATEGORY.SMB = '';
                this.CUSTOMER_CATEGORY.STANDARD = '';
                this.FILE_CABINET.CONTACTS_UPLOAD_FOLDER_ID = '20453408'; // File Cabinet > User Documents > Contacts
                this.FILE_CABINET.CONTACTS_PROCESSED_FOLDER_ID = '20453409'; // File Cabinet > User Documents > Contacts > Processed
                this.FILE_CABINET.USER_DOCUMENTS_FOLDER = 23256797;
                this.FILE_CABINET.CUSTOMER_SUBSCRIPTION_PROFILES = 24275061;
                this.UPGRADE_DOWNGRADE_HOLD_MUSIC.forTheLoveOfMoneyUrl =
                    'https://3980483.app.netsuite.com/core/media/media.nl?id=21694168&c=3980483&h=oaAwjtp9VwiCr_5MOZFqXEhWFfgjUWYH3guG8VxaDLKhBHrg&_xt=.mp3';
                this.UPGRADE_DOWNGRADE_HOLD_MUSIC.iNeedADollarUrl =
                    'https://3980483.app.netsuite.com/core/media/media.nl?id=21694165&c=3980483&h=t3FIgHZOr0vQdv0ub78uzQQFur7NPlZQp0wXSp-JpggE25LB&_xt=.mp3';
                this.UPGRADE_DOWNGRADE_HOLD_MUSIC.moneyUrl =
                    'https://3980483.app.netsuite.com/core/media/media.nl?id=21694167&c=3980483&h=WPrO3sLCIud6qcOXgD4GQ0FPZjA23Dp9sY7tnOm37tTcSQjf&_xt=.mp3';
                this.RECURRENCE.MONTHLY = '1';
                this.RECURRENCE.ANNUALLY = '2';
                //this.RECURRENCE.QUARTERLY = '';
                this.TAX_GROUPS.CA_PST_BC = '759161';
                this.TAX_GROUPS.CA_PST_SK = '759164';
                this.TAX_GROUPS.UNDEF_CAN = '759156'; // CA-Zero
                this.NSDEV_GROUP = '32056790';
                this.SALES_ORDER_DISCOUNT_DESCRIPTION_ITEM = '796203';
                this.FILE_CABINET.WORKDAY_FOLDER_ID = '17636408';
                this.ADD_ON_PRICE_RECURRENCE.MONTHLY = '1';
                this.ADD_ON_PRICE_RECURRENCE.YEARLY = '2';
                this.ADD_ON_PRICE_RECURRENCE.ANNUALLY = '101';
                this.ADD_ON_PRICE_RECURRENCE.QUARTERLY = '102';
                this.JE_APPROVER.CHARGEBACKS = 29452103; // Jennifer Foster  22656107; // Rachel LaVelle
                this.ATE_INTEGRATION_AGENCY_ID_URL = 'https://wpe-one-agency.wpengine.com/api/v1/conversion/create';
                this.ATE_INTEGRATION_AGENCY_ID_TOKEN = '$0949016924674d7236b284f22e7$';
                this.PRICEBOOK_REGION_BASE = '';
                this.PRICEBOOK_REGION_GER = '';
                this.GOOD_FAITH_CREDITS.GOOD_FAITH_CREDIT_BILLING = '3139';
                this.GOOD_FAITH_CREDITS.GOOD_FAITH_CREDIT_BILLING_FOREIGN = '933728';
                this.PROMOTION_STATUS.ACTIVE = '1';
                this.PROMOTION_STATUS.INACTIVE = '2';
                this.PROMOTION_STATUS.EXPIRED = '3';
                this.SUBSCRIPTION_PLAN.SERVER_TYPE_SHARED = '1';
                this.SUBSCRIPTION_PLAN.SERVER_TYPE_DEDICATED = '2';
                this.PAYMENT_OPTIONS.CASH = '1';
                this.PAYMENT_OPTIONS.CHECK = '2';
                this.PAYMENT_OPTIONS.WIRE_TRANSFER = '4641205';
                this.CHANGE_ORDER_REASON.NEW_SUBSCRIPTION = '1';
                this.CHANGE_ORDER_REASON.UPGRADED_SUBSCRIPTION = '2';
                this.CHANGE_ORDER_REASON.DOWNGRADED_SUBSCRIPTION = '3';
                this.CHANGE_ORDER_REASON.PROJECT_START = '4';
                this.CHANGE_ORDER_REASON.PROJECT_END = '5';
                this.CHANGE_ORDER_REASON.UNPAID = '6';
                this.CHANGE_ORDER_REASON.BAD_DEBT = '7';
                this.CHANGE_ORDER_REASON.BAD_DEBT_PAID = '8';
                this.CHANGE_ORDER_REASON.ADD_ON_MODIFICATION = '9';
                this.CHANGE_ORDER_REASON.CUSTOMER_TERMINATION = '10';
                this.MIGRATION_UPDATE_URL = 'http://my.wpengine.com/manage?account_id=';
                this.MIGRATION_UPDATE_EMAIL_TEMPLATE = 216;
                this.MIGRATION_PROMOTION_TEMPLATE = 213;
                this.PAYMENT_METHODS.STRIPE = 23;
                this.PAYMENT_METHODS.CASH = 1; // Cash
                this.PAYMENT_METHODS.CHECK = 2; // Check
                this.PAYMENT_METHODS.WIRE_TRANSFER = 7; // Wire Transfer
                this.PAYMENT_OPTIONS.STRIPE = 8178131;
                this.DUMMY_ITEM_FOR_CLOSING_SALES_ORDER = '935351';
            }
        }

        getHost() {
            let domain = url.resolveDomain({
                hostType: url.HostType.APPLICATION
            });
            return domain;
        }

        /**
         * Safe function to check for null, empty, or whitespace characters
         * @param {any} input
         *
         * @returns {string} - Returns true if the input is null, empty string or undefined
         */
        isNullOrWhitespace(input) {
            if (typeof input === 'string') {
                return !input || !input.trim();
            }
            if (typeof input === 'undefined' || input === null) {
                return true;
            }
            return false;
        }
        /**
         * Search a string for a sub string
         * @param {string} stringToSearch - string to search
         * @param {string} stringToFind - string to find
         * @returns {bool} returns true if the stringToFind is contained in the stringToSearch
         */
        contains(stringToSearch, stringToFind) {
            if (
                stringToSearch === undefined ||
                stringToSearch === null ||
                stringToFind === undefined ||
                stringToFind === null
            ) {
                return false;
            } else {
                return stringToSearch.indexOf(stringToFind, 0) !== -1;
            }
        }

        /**
         * Determind if a string starts with a sub string
         * @param {string} stringToSearch - string to search
         * @param {string} stringToFind - string to find
         * @returns {bool} returns true if the stringToSearch starts with stringToFind
         */
        startsWith(stringToSearch, stringToFind) {
            if (
                stringToSearch === undefined ||
                stringToSearch === null ||
                stringToFind === undefined ||
                stringToFind === null
            ) {
                return false;
            } else {
                return stringToSearch.lastIndexOf(stringToFind, 0) === 0;
            }
        }
    };
});
