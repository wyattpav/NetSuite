/* eslint no-autofix/strict: 0 */ // --> OFF
/**
 * wpe_restlet_utils.js
 * @NApiVersion 2.1
 * @NModuleScope Public
 */

/** WPE Restlet Utils
 *
 * Module History:
 *   Version         Date            Author          Remarks
 *   1.1             Sept 24 2021    Blake Versiga   Upadate between to accept null for endString
 *   1.2             June 13 2022    Blake Versiga   Added WPE Error Log functions
 *
 *
 */
'use strict';

define([
    'N/currency',
    'N/error',
    'N/url',
    'N/ui/message',
    'N/search',
    'N/record',
    'N/format',
    'N/https',
    'N/email',
    'SuiteScripts/ESM/Modules/wpe_esm_config',
    'N/query'
], function (currency, error, url, message, search, record, format, https, email, EsmConfig, query) {
    function buildSearch(type, filters, columns) {
        return runSearch({
            type: type,
            filters: filters,
            columns: columns
        }).map(function (r) {
            let obj = {};
            for (let key in columns) {
                obj[key] = r.getValue(columns[key]);
            }
            return obj;
        });
    }

    function runSearch(params) {
        if (!Array.isArray(params.columns) && typeof params.columns === 'object') {
            params.columns = Object.keys(params.columns).map(function (c) {
                return params.columns[c];
            });
        }
        let fullSearch = search.create(params).run();
        let results = [];
        let chunk = [];
        let index = 0;
        do {
            chunk = fullSearch.getRange({ start: 1000 * index, end: 1000 * (index + 1) }) || [];
            results = results.concat(chunk);
            index++;
        } while (chunk.length === 1000);

        return results;
    }

    /**
     * Function to handle and throw a custom error.
     *
     * @param {Error} e - The error object.
     * @throws {Error} - The custom error object with a 400 status code and the error message.
     */
    function returnError(e) {
        let errorMessage = e.message;
        let custom_error = error.create({
            name: '400',
            message: errorMessage,
            notifyOff: false
        });
        custom_error.toString = function () {
            return custom_error.message;
        };
        throw custom_error;
    }

    /**
     * Safe function to check for null, empty, or whitespace characters
     * @param {any} input
     *
     * @returns {string} - Returns true if the input is null, empty string or undefined
     */
    function isNullOrWhitespace(input) {
        // if (typeof input === 'string') {
        //     return !input || !input.trim();
        // }
        // if (typeof input === 'undefined' || input === null) {
        //     return true;
        // }
        // return false;
        if (typeof input === 'string') {
            return !input || !input.trim();
        }
        if (typeof input === 'undefined' || input === null || (typeof input === 'number' && isNaN(input))) {
            return true;
        }
        if (Array.isArray(input)) {
            return input.length === 0;
        }
        if (typeof input === 'object') {
            return isEmpty(input);
        }
        return false;
    }

    /**
     *
     * @param {string} scriptId - scriptId for the suitelet
     * @param {*} deploymentId - deploymentId for the suitelet
     * @param {object} params - Array of key value pairs EX. [['action', 'CREATEBADDEBTINVOICE'], ['itemId', BAD_DEBT_ADJUSTMENT_ITEM]]
     * @param {bool} returnExternalUrl - if true the URL is returned as an external url otherwise it is returned as an internal URL
     */
    function createSuiteletURL(scriptId, deploymentId, params, returnExternalUrl = false) {
        let baseURL = url.resolveScript({
            scriptId: scriptId,
            deploymentId: deploymentId,
            returnExternalUrl: returnExternalUrl
        });

        if (params) {
            for (let i = 0; i < params.length; i++) {
                baseURL += '&' + params[i][0] + '=' + params[i][1];
            }
        }
        return baseURL;
    }

    function formatMessage(messages) {
        // {message: value, success: success}
        let rows = '';
        for (let i = 0; i < messages.length; i++) {
            rows +=
                '<tr><td style="width: 700px;">' +
                messages[i].message +
                '</td><td style="width: 300px;">' +
                messages[i].success +
                '</td></tr>';
        }
        let html = '<table><tbody>' + rows + '</tbody></table>';
        return html;
    }

    function showMessage(myTitle, myMessage, myType, myDuration) {
        let myMsg = message.create({ title: myTitle, message: myMessage, type: myType });
        if (myDuration) {
            myMsg.show({
                duration: myDuration
            });
        } else {
            myMsg.show();
        }

        //console.log('Showing A Message', myMessage);
        return myMsg;
    }

    async function pausecomp(milliseconds) {
        sleep(milliseconds);
        return;
        //await new Promise((r) => setTimeout(r, milliseconds));
        let date = new Date();
        let curDate = null;
        do {
            curDate = new Date();
        } while (curDate - date < milliseconds);
    }

    /**
     *
     * @param {int} subscriptionId
     * @returns {int} lineCount - number of IN_ADVANCE lines on a subscription
     */
    function getInAdvancedLineCount(subscriptionId) {
        let lineCount = 0;
        let wpeErrorLogContext = 'wpe_restlet_utils-getInAdvancedLineCount';
        let logger = {
            subscriptionId
        };
        try {
            if (getInt(subscriptionId) > 0) {
                let lineCountSql = `SELECT count(id) subscriptionlinecount FROM subscriptionline 
                                    WHERE subscription = ${subscriptionId} 
                                    AND billingmode = 'IN_ADVANCE' 
                                    AND subscriptionlinestatus = 'ACTIVE'`;

                logger.lineCountSql = lineCountSql;

                let lineCountQueryResultsObj = runQuery(lineCountSql);

                if (lineCountQueryResultsObj && lineCountQueryResultsObj.length > 0) {
                    lineCount = lineCountQueryResultsObj[0].subscriptionlinecount;
                }

                logger.lineCount = lineCount;
            } else {
                throw new Error(`Invalid Subscription Id: ${subscriptionId}`);
            }
            wpeErrorLog({
                message: `Entering/Leaving - Subscription Id: ${subscriptionId} - Line Count: ${lineCount}`,
                location: wpeErrorLogContext,
                data: JSON.stringify(logger, null, 2)
            });
        } catch (error) {
            wpeErrorLog({
                message: error.message,
                location: wpeErrorLogContext,
                level: 'exception',
                callStack: error.stack || '',
                data: JSON.stringify(logger, null, 2)
            });
        }
        return lineCount;
    }

    /**
     *
     * @param {string - required} customerId - customer Id for which to retrieve the department and location
     * @param {string} transactionType - if null or empty, it will return the department and location of the first transaction,
     *                                   otherwise it will look for the passed transaction type
     */
    function getCustomerDefaultDepartmentAndLocation(customerId, transactionType) {
        let departmentAndLocation = { department: '', location: '' };
        let netsuiteTransactionType = transactionType;
        if (!isNullOrWhitespace(customerId)) {
            if (!isNullOrWhitespace(netsuiteTransactionType)) {
                netsuiteTransactionType = netsuiteTransactionType.toLowerCase();
            }
            let filters = [['name', 'anyof', customerId], 'AND', ['mainline', 'is', 'T']];
            if (!isNullOrWhitespace(netsuiteTransactionType)) {
                filters.push('AND');
                filters.push(['type', 'anyof', 'CustInvc']);
            }
            let columns = [
                'ordertype',
                'location',
                'department',
                'type',
                'transactionnumber',
                search.createColumn({
                    name: 'trandate',
                    sort: search.Sort.DESC
                })
            ];
            let transactionSearchObj = search.create({
                type: 'transaction',
                filters: filters,
                columns: columns
            });
            log.debug('search', JSON.stringify(transactionSearchObj.run()));

            transactionSearchObj.run().each(function (result) {
                log.debug('getCustomerDefaultDepartmentAndLocation result', JSON.stringify(result));
                departmentAndLocation.locationId = result.getValue({ name: 'location' });
                departmentAndLocation.departmentId = result.getValue({ name: 'department' });
                return false;
            });
        }
        return departmentAndLocation;
    }

    /**
     * Returns a Netsuite Date for Today
     */
    function getToday() {
        let today = format.format({
            value: new Date(),
            type: format.Type.DATE
        });
        return new Date(today);
    }

    /**
     * @param {object} obj
     *     {string}  obj.logLevel - 1=Debug, 2=Error 3=Audit
     *     {string}  obj.context - location that produced the log message
     *     {string}  obj.actionType - event type being logged
     *     {string}  obj.message - the log message
     *     {string}  obj.request - the http or restlet request
     *     {string}  obj.response - the http or restlet response
     *     {string}  obj.callstack - exception call stack if available
     *     {string}  obj.link - link to the target.  If not provided a link is created using the record type and record id
     *     {string}  obj.recordType - record type being logged
     *     {string}  obj.recordId - internal id of the record
     *     {string}  obj.transactionId - internal id of the transaction record (links to a transaction)
     *     {string}  obj.entityId - internal id of the entity record (links to a entity)
     *     {string}  obj.itemId - internal id of the item record (links to an item)
     *     {string}  obj.subscriptionId - internal id of the subscription (links to a subscription)
     * @returns {string} returns Newly created WPE Log record id
     *
     */
    function wpeLog(obj) {
        let wpeLogRecordId = 0;
        try {
            //log.debug('wpeLog obj', JSON.stringify(obj));
            if (obj && !isNullOrWhitespace(obj.message)) {
                let logLevel = (isNullOrWhitespace(obj.logLevel) ? 'DEBUG' : obj.logLevel).toLowerCase();
                // parse parameters
                let context = parse(obj.context);
                if (isNullOrWhitespace(context)) {
                    context = parse(obj.location);
                }
                let actionType = parse(obj.actionType);
                let logMessage = parse(obj.message);
                let request = parse(obj.request);
                let response = parse(obj.response);
                let callstack = parse(obj.callstack);
                let link = parse(obj.link);
                let recordType = parse(obj.recordType);
                let recordId = parse(obj.recordId);
                let transactionId = parse(obj.transactionId);
                let entityId = parse(obj.entityId);
                let itemId = parse(obj.itemId);
                let subscriptionId = parse(obj.subscriptionId);
                let logExecutionMessage = parseBool(obj.logExecutionMessage);
                wpeLogRecordId = createWpeLog(
                    logMessage,
                    logLevel,
                    recordType,
                    recordId,
                    link,
                    actionType,
                    context,
                    transactionId,
                    subscriptionId,
                    entityId,
                    itemId,
                    callstack,
                    request,
                    response,
                    logExecutionMessage
                );
            }
        } catch (error) {
            try {
                log.error('Exception thrown in wpeErrorLog', error.message);
                log.debug('wpeErrorLog obj', JSON.stringify(obj));
            } catch (error) {
                log.error('Exception thrown in wpeErrorLog - Catch', error.message);
            }
        }
        return wpeLogRecordId;
    }

    /**
     *
     * @param {object} obj
     *     {string} logMessage - the log message
     *     {string} logLevel - 1=Debug, 2=Error 3=Audit
     *     {string} recordType - record type being logged
     *     {string} recordId - internal id of the record
     *     {string} link - link to the target.  If not provided a link is created using the record type and record id
     *     {string} actionType - event type being logged
     *     {string} context - location that produced the log message
     *     {string} transactionId - internal id of the transaction record (links to a transaction)
     *     {string} subscriptionId - internal id of the subscription (links to a subscription)
     *     {string} entityId - internal id of the entity record (links to a entity)
     *     {string} itemId - internal id of the item record (links to an item)
     *     {string} callstack - exception call stack if available
     *     {string} request - the http or restlet request
     *     {string} response - the http or restlet response
     *     {bool}   logExecutionMessage - if true the message will be logged to the script execution log
     * @returns {string} returns Newly created WPE Log record id
     *
     */
    function createWpeLog(
        logMessage,
        logLevel,
        recordType,
        recordId,
        link,
        actionType,
        context,
        transactionId,
        subscriptionId,
        entityId,
        itemId,
        callstack,
        request,
        response,
        logExecutionMessage
    ) {
        let wpeLogRecordId = 0;
        try {
            if (isNullOrWhitespace(logMessage)) {
                // Check required field
                //log.debug({ title: 'returning from createWpeLog', details: 'message is empty' });
                return;
            }

            let level = (isNullOrWhitespace(logLevel) ? 'debug' : logLevel).toLowerCase();
            let logLink = link;
            let wpeLogRecord = record.create({
                type: 'customrecord_wpe_log',
                isDynamic: true
            });
            wpeLogRecord.setValue('custrecord_wpe_log_message', logMessage.substr(0, 300));
            wpeLogRecord.setValue('custrecord_wpe_log_level', level);
            wpeLogRecord.setValue('custrecord_wpe_log_type', recordType === '0' ? null : recordType);
            wpeLogRecord.setValue('custrecord_wpe_log_record_id', recordId === '0' ? null : recordId);
            if (isNullOrWhitespace(link) && recordType && recordId && recordId.toString() !== '0') {
                let host = url.resolveDomain({
                    hostType: url.HostType.APPLICATION
                });
                let recordLink = url.resolveRecord({
                    isEditMode: false,
                    recordId: recordId,
                    recordType: recordType
                });
                // log.debug({
                //     title: 'host / recordLink',
                //     details: 'host: ' + host + '   recordLink: ' + recordLink
                // })
                logLink = 'https://' + host + recordLink;
            }
            wpeLogRecord.setValue('custrecord_wpe_log_link', logLink || '');
            wpeLogRecord.setValue('custrecord_wpe_log_action_type', actionType || '');
            wpeLogRecord.setValue('custrecord_wpe_log_context', context || '');
            wpeLogRecord.setValue('custrecord_wpe_log_request', parse(request).substring(0, 1000000));
            wpeLogRecord.setValue('custrecord_wpe_log_response', parse(response).substring(0, 1000000));
            wpeLogRecord.setValue('custrecord_wpe_log_call_stack', callstack || '');
            if (transactionId > 0) {
                wpeLogRecord.setValue('custrecord_wpe_log_transaction', transactionId);
            }
            if (entityId > 0) {
                wpeLogRecord.setValue('custrecord_wpe_log_entity', entityId);
            }
            if (subscriptionId > 0) {
                wpeLogRecord.setValue('custrecord_wpe_log_subscription', subscriptionId);
            }
            if (itemId > 0) {
                wpeLogRecord.setValue('custrecord_wpe_log_item', itemId);
            }
            wpeLogRecordId = wpeLogRecord.save();
            //log.debug({ title: 'wpeLogId', details: wpeLogId });

            //log.debug({ title: 'logExecutionMessage', details: parseBool(logExecutionMessage) });
            if (parseBool(logExecutionMessage)) {
                switch (logLevel) {
                    case 'audit':
                        log.audit('wpeLogMessage', logMessage);
                        break;

                    case 'error':
                        log.error('wpeLogMessage', logMessage);
                        break;

                    case 'emergency':
                        log.emergency('wpeLogMessage', logMessage);
                        break;

                    case 'exception':
                        log.audit('wpeLogMessage', logMessage);
                        break;

                    default:
                        log.debug({ title: 'wpeLogMessage', details: logMessage });
                        break;
                }
            }
        } catch (error) {
            try {
                log.error({ title: 'error creating WPE Log message', details: error.message });
            } catch (error) {
                log.error({ title: 'error creating WPE Log message - Catch', details: error.message });
            }
        }
        return wpeLogRecordId;
    }

    /** wpeErrorLogPromise
     * @param {object} obj
     *     {string}    [obj.message] - the log message
     *     {string}    [obj.location] - location from where the message was logged ex. wpe_restlet_utils-wpeLogError
     *     {string}    [obj.level] - ex 'Debug', 'Error' 'Audit' 'Exception'
     *     {string}    [obj.executionContext] - ex 'create', 'edit' 'xedit' 'approve'
     *     {string}    [obj.callStack] - exception call stack if available
     *     {longText}  [obj.data] - data to be logged
     *     {longText}  [obj.request] - the http or restlet request
     *     {longText}  [obj.response] - the http or restlet response
     *     {employee}  [obj.contactId] - Employee Record for the Primary Contact
     *     {string}    [obj.sendNotification] - If checked a notification will be sent
     *     {script}    [obj.scriptId] - the id of the Executing Script
     *     {employee}  [obj.resolvedById] - Employee that researched the Issue
     *     {string}    [obj.resolution] - Resolution Details
     *     {string}    [obj.emailList] - List of EMails to send
     *     {string}    [obj.slackChannelsList] - List of Slack Channels to notify
     *     {bool}      [obj.logExecutionMessage] - if true, the message with be written to the Script Execution Log
     *     {string}    [obj.link] - link to the target.  If not provided a link is created using the record type and record id
     *     {string}    [obj.recordType] - record type being logged
     *     {string}    [obj.recordId] - internal id of the record
     *     {string}    [obj.transactionId] - internal id of the transaction record (links to a transaction)
     *     {string}    [obj.entityId] - internal id of the entity record (links to a entity)
     *     {string}    [obj.itemId] - internal id of the item record (links to an item)
     *     {string}    [obj.subscriptionId] - internal id of the subscription (links to a subscription)
     *     {string}    [obj.emailAuthorId] - internal id of the employee that sent the message
     *     {bool}      [obj.logWpeLog] - if true, the message with be written to the WPE Log
     *     return {Promise}
     */
    function wpeErrorLogPromise(obj) {
        return new Promise((resolve) => {
            wpeErrorLog(obj);
            resolve();
            return;
        });
    }

    /**
     * @param {object} obj
     *     {string}    [obj.message] - the log message
     *     {string}    [obj.location] - location from where the message was logged ex. wpe_restlet_utils-wpeLogError
     *     {string}    [obj.level] - ex 'Debug', 'Error' 'Audit' 'Exception'
     *     {string}    [obj.executionContext] - ex 'create', 'edit' 'xedit' 'approve'
     *     {string}    [obj.callStack] - exception call stack if available
     *     {longText}  [obj.data] - data to be logged
     *     {longText}  [obj.request] - the http or restlet request
     *     {longText}  [obj.response] - the http or restlet response
     *     {employee}  [obj.contactId] - Employee Record for the Primary Contact
     *     {string}    [obj.sendNotification] - If checked a notification will be sent
     *     {script}    [obj.scriptId] - the id of the Executing Script
     *     {employee}  [obj.resolvedById] - Employee that researched the Issue
     *     {string}    [obj.resolution] - Resolution Details
     *     {string}    [obj.emailList] - List of EMails to send
     *     {string}    [obj.slackChannelsList] - List of Slack Channels to notify
     *     {bool}      [obj.logExecutionMessage] - if true, the message with be written to the Script Execution Log
     *     {string}    [obj.link] - link to the target.  If not provided a link is created using the record type and record id
     *     {string}    [obj.recordType] - record type being logged
     *     {string}    [obj.recordId] - internal id of the record
     *     {string}    [obj.transactionId] - internal id of the transaction record (links to a transaction)
     *     {string}    [obj.entityId] - internal id of the entity record (links to a entity)
     *     {string}    [obj.itemId] - internal id of the item record (links to an item)
     *     {string}    [obj.subscriptionId] - internal id of the subscription (links to a subscription)
     *     {string}    [obj.emailAuthorId] - internal id of the employee that sent the message
     *     {bool}      [obj.logWpeLog] - if true, the message with be written to the WPE Log
     * @returns {string} returns Newly created WPE Error Log record id
     *
     */
    function wpeErrorLog(obj) {
        let wpeErrorLogRecordId = 0;
        try {
            //log.debug('wpeLog obj', JSON.stringify(obj));
            if (obj && !isNullOrWhitespace(obj.message)) {
                let level = (isNullOrWhitespace(obj.level) ? 'DEBUG' : obj.level).toLowerCase();
                // parse parameters
                let logMessage = parse(obj.message);
                let location = parse(obj.location);
                if (isNullOrWhitespace(location) && !isNullOrWhitespace(obj.context)) {
                    location = parse(obj.context);
                }
                let executionContext = parse(obj.executionContext);
                let callStack = parse(obj.callStack);
                if (isNullOrWhitespace(callStack) && !isNullOrWhitespace(obj.callstack)) {
                    callStack = parse(obj.callstack);
                }
                let data = parse(obj.data);
                let request = parse(obj.request);
                let response = parse(obj.response);
                let contactId = getInt(obj.contactId) > 0 ? getInt(obj.contactId) : null;
                let sendNotification = parse(obj.sendNotification);
                let scriptId = getInt(obj.scriptId) > 0 ? getInt(obj.scriptId) : null;
                let resolvedById = getInt(obj.resolvedById) > 0 ? getInt(obj.resolvedById) : null;
                let resolution = parse(obj.resolution);
                let emailList = parse(obj.emailList);
                let slackChannelsList = Array.isArray(obj.slackChannelsList)
                    ? obj.slackChannelsList
                    : parse(obj.slackChannelsList);
                let logExecutionMessage = parseBool(obj.logExecutionMessage);

                let link = parse(obj.link);
                let recordType = parse(obj.recordType);
                let recordId = getInt(obj.recordId);
                let transactionId = getInt(obj.transactionId);
                let entityId = getInt(obj.entityId);
                let itemId = getInt(obj.itemId);
                let subscriptionId = getInt(obj.subscriptionId);
                let logWpeLog = parseBool(obj.logWpeLog);
                if (isNullOrWhitespace(link) && !isNullOrWhitespace(recordType) && getInt(recordId) > 0) {
                    let host = url.resolveDomain({
                        hostType: url.HostType.APPLICATION
                    });
                    let recordLink = url.resolveRecord({
                        isEditMode: false,
                        recordId: recordId,
                        recordType: recordType
                    });
                    link = 'https://' + host + recordLink;
                }
                let emailAuthorId = getInt(obj.emailAuthorId) > 0 ? getInt(obj.emailAuthorId) : null;

                wpeErrorLogRecordId = createWpeErrorLog(
                    logMessage,
                    location,
                    level,
                    executionContext,
                    callStack,
                    data,
                    request,
                    response,
                    contactId,
                    sendNotification,
                    scriptId,
                    resolvedById,
                    resolution,
                    emailList,
                    slackChannelsList,
                    logExecutionMessage,
                    link,
                    recordType,
                    recordId,
                    transactionId,
                    entityId,
                    subscriptionId,
                    itemId,
                    emailAuthorId
                );
                if (logWpeLog) {
                    createWpeLog(
                        logMessage,
                        level,
                        recordType,
                        recordId,
                        link,
                        executionContext,
                        location,
                        transactionId,
                        subscriptionId,
                        entityId,
                        itemId,
                        callStack,
                        request,
                        response,
                        false
                    );
                }
            }
        } catch (error) {
            try {
                log.error('Exception thrown in wpeErrorLog', error.message);
                log.debug('wpeErrorLog obj', JSON.stringify(obj));
            } catch (error) {
                log.error('Exception thrown in wpeErrorLog - Catch', error.message);
            }
        }
        return wpeErrorLogRecordId;
    }

    /**
     * @param {object} obj
     *     {string}    logMessage - the log message
     *     {string}    location - location from where the message was logged ex. wpe_restlet_utils-wpeLogError
     *     {string}    level - ex 'Debug', 'Error' 'Audit' 'Exception'
     *     {string}    executionContext - ex 'create', 'edit' 'xedit' 'approve'
     *     {string}    callStack - exception call stack if available
     *     {longText}  data - data to be logged
     *     {longText}  request - the http or restlet request
     *     {longText}  response - the http or restlet response
     *     {employee}  contactId - Employee Record for the Primary Contact
     *     {string}    sendNotification - If checked a notification will be sent
     *     {script}    scriptId - Executing Script
     *     {employee}  resolvedById - Employee that researched the Issue
     *     {string}    resolution - Resolution Details
     *     {bool}      logExecutionMessage - if true, the message with be written to the Script Execution Log
     *     {string}    link - link to the target.  If not provided a link is created usi
     *     {string}    recordType - record type being logged
     *     {string}    recordId - internal id of the record
     *     {string}    transactionId - internal id of the transaction record (links to a
     *     {string}    entityId - internal id of the entity record (links to a entity)
     *     {string}    itemId - internal id of the item record (links to an item)
     *     {string}    subscriptionId - internal id of the subscription (links to a subs
     *     {string}    emailAuthorId - internal id of the employee that sent the message
     * @returns {string} returns Newly created WPE Error Log record id
     *
     */
    function createWpeErrorLog(
        logMessage,
        location,
        level,
        executionContext = '',
        callStack = '',
        data = '',
        request = '',
        response = '',
        contactId = null,
        sendNotification = '',
        scriptId = null,
        resolvedById = null,
        resolution = '',
        emailList = '',
        slackChannelsList = '',
        logExecutionMessage = false,
        link = null,
        recordType = '',
        recordId = null,
        transactionId = null,
        entityId = null,
        subscriptionId = null,
        itemId = null,
        emailAuthorId = null
    ) {
        let wpeErrorLogRecordId = 0;
        try {
            if (isNullOrWhitespace(logMessage)) {
                // Check required field
                log.debug({ title: 'returning from createWpeErrorLog', details: 'logMessage is empty' });
                return;
            }

            let logLevel = (isNullOrWhitespace(level) ? 'debug' : level).toLowerCase();

            let wpeErrorLogRecord = record.create({
                type: 'customrecord_wpe_error_log',
                isDynamic: false
            });

            wpeErrorLogRecord.setValue('custrecord_wpe_error_log_message', logMessage.substr(0, 300));
            wpeErrorLogRecord.setValue('custrecord_wpe_error_log_location', location || '');
            wpeErrorLogRecord.setValue('custrecord_wpe_error_log_level', level || '');
            wpeErrorLogRecord.setValue('custrecord_wpe_error_log_exec_context', executionContext.substr(0, 300) || '');
            wpeErrorLogRecord.setValue('custrecord_wpe_error_log_call_stack', callStack || '');
            wpeErrorLogRecord.setValue('custrecord_wpe_error_log_data', parse(data).substring(0, 1000000));
            wpeErrorLogRecord.setValue('custrecord_wpe_error_log_request', parse(request).substring(0, 1000000));
            wpeErrorLogRecord.setValue('custrecord_wpe_error_log_response', parse(response).substring(0, 1000000));
            wpeErrorLogRecord.setValue('custrecord_wpe_error_log_contact', contactId || '');
            wpeErrorLogRecord.setValue('custrecord_wpe_error_log_send_notificati', parseBool(sendNotification));
            wpeErrorLogRecord.setValue('custrecord_wpe_error_log_script', scriptId || '');
            wpeErrorLogRecord.setValue('custrecord_wpe_error_log_resolved_by', resolvedById || '');
            wpeErrorLogRecord.setValue('custrecord_wpe_error_log_resolution', resolution || '');
            wpeErrorLogRecord.setValue('custrecord_wpe_error_log_email_list', emailList || '');
            wpeErrorLogRecord.setValue('custrecord_wpe_error_log_slack_channels', slackChannelsList || '');
            wpeErrorLogRecord.setValue(
                'custrecord_wpe_error_log_time',
                new Date(format.format({ value: new Date(), type: format.Type.DATETIMETZ }))
            );
            wpeErrorLogRecord.setValue('custrecord_wpe_error_log_link', link);
            wpeErrorLogRecord.setValue('custrecord_wpe_error_log_record_type', recordType);
            if (recordId > 0) {
                wpeErrorLogRecord.setValue('custrecord_wpe_error_log_record_id', recordId);
            }
            if (transactionId > 0) {
                wpeErrorLogRecord.setValue('custrecord_wpe_error_log_transaction_id', transactionId);
            }
            if (entityId > 0) {
                wpeErrorLogRecord.setValue('custrecord_wpe_error_log_entity_id', entityId);
            }
            if (subscriptionId > 0) {
                wpeErrorLogRecord.setValue('custrecord_wpe_error_log_subscription_id', subscriptionId);
            }
            if (itemId > 0) {
                wpeErrorLogRecord.setValue('custrecord_wpe_error_log_item_id', itemId);
            }
            wpeErrorLogRecordId = wpeErrorLogRecord.save();
            //log.debug('wpeErrorLogId', `customrecord_wpe_error_log:${wpeErrorLogRecordId}`);
            //log.debug('slackChannelsList', `slackChannelsList:${slackChannelsList}`);
            //log.debug('Array.isArray(slackChannelsList)', `Array.isArray(slackChannelsList):${Array.isArray(slackChannelsList)}`);
            if (Array.isArray(slackChannelsList) || !isNullOrWhitespace(slackChannelsList)) {
                sendSlackMessage(slackChannelsList, logMessage);
                log.debug('slack sent: ' + slackChannelsList, logMessage);
            }
            if (!isNullOrWhitespace(emailList) && sendNotification && emailAuthorId > 0) {
                email.send({
                    author: emailAuthorId, //2863,
                    body: logMessage,
                    recipients: emailList, //'blake@robinstonetech.com'
                    subject: 'subject',
                    attachments: null,
                    bcc: null,
                    cc: null,
                    isInternalOnly: false,
                    relatedRecords: null,
                    replyTo: null
                });
            }
            if (parseBool(logExecutionMessage)) {
                switch (logLevel) {
                    case 'audit':
                        log.audit('wpeErrorLogMessage', logMessage);
                        break;

                    case 'error':
                        log.error('wpeErrorLogMessage', logMessage);
                        break;

                    case 'emergency':
                        log.emergency('wpeErrorLogMessage', logMessage);
                        break;

                    case 'exception':
                        log.error('wpeErrorLogMessage', logMessage);
                        break;

                    default:
                        log.debug({ title: 'wpeErrorLogMessage', details: logMessage });
                        break;
                }
            }
        } catch (error) {
            try {
                log.error({ title: 'error creating WPE Error Log', details: error + ' ' + error.stack });
            } catch (error) {
                log.error({ title: 'error creating WPE Error Log - Catch', details: error });
            }
        }
        return wpeErrorLogRecordId;
    }

    /**
     * Returns a string parsed from an object.  If the value is not a string an empty string is returned.
     * @param {object} value - object to parse
     */
    function parse(value) {
        if (value === undefined || value === null || value === 'null' || isObject(value)) {
            return '';
        }
        return '' + value;
    }

    /**
     * Determind if a string starts with a sub string
     * @param {string} stringToSearch - string to search
     * @param {string} stringToFind - string to find
     * @returns {bool} returns true if the stringToSearch starts with stringToFind
     */
    function startsWith(stringToSearch, stringToFind) {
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
    /**
     * Determind if a string ends with a sub string
     * @param {string} stringToSearch - string to search
     * @param {string} stringToFind - string to find
     * @returns {bool} returns true if the stringToSearch ends with stringToFind
     */
    function endsWith(stringToSearch, stringToFind) {
        if (
            stringToSearch === undefined ||
            stringToSearch === null ||
            stringToFind === undefined ||
            stringToFind === null
        ) {
            return false;
        } else {
            return stringToSearch.indexOf(stringToFind, stringToSearch.length - stringToFind.length) !== -1;
        }
    }

    /**
     * Search a string for a sub string
     * @param {string} stringToSearch - string to search
     * @param {string} stringToFind - string to find
     * @returns {bool} returns true if the stringToFind is contained in the stringToSearch
     */
    function contains(stringToSearch, stringToFind) {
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
     * Safe parse of a string to a bool
     * @param {string} str - string to convert to a bool
     */
    function parseBool(str) {
        if (str) {
            if (typeof str === typeof true) {
                return str;
            }
            switch (str.toLowerCase().trim()) {
                case 'true':
                case 'yes':
                case '1':
                case 't':
                    return true;
                case 'false':
                case 'no':
                case '0':
                case 'f':
                case null:
                    return false;
                default:
                    return Boolean(str);
            }
        }
        return false;
    }

    /**
     * Save check to if the parameter is of type object
     * @param {*} obj - parameter to check
     * @returns {bool} - true if the object is of type object
     */
    function isObject(obj) {
        return obj === Object(obj);
    }

    /**
     * Save check to see if an object has properties
     * @param {object} obj - object to check for properties
     * @returns {bool} - true if the object has properties
     */
    function isEmpty(obj) {
        let result = true;
        if (isObject(obj)) {
            if (obj instanceof Date) {
                result = false;
            } else {
                result = Object.keys(obj).length === 0;
            }
        }
        return result;
    }

    /**
     * Save check to see if a string is a valid numberic digit
     * @param {string} char - string to check for a valid numberic digit
     * @returns {bool} - true if n is a valid numberic digit
     */
    function isDigit(char) {
        return char >= '0' && char <= '9';
    }

    /**
     * Save check to see if a string is a valid character
     * @param {string} ch - string to check for a valid character
     * @returns {bool} - true if n is a valid character
     */
    function isCharacter(ch) {
        return typeof ch === 'string' && ch.length === 1 && ((ch >= 'a' && ch <= 'z') || (ch >= 'A' && ch <= 'Z'));
    }

    /**
     * returns the string between two strings
     * @param {string} str - string to search
     * @param {string} startString - starting delimiter
     * @param {string} endString - ending delimiter (if null, undefined, or '' the string after the first occurance startString is returned)
     * @returns {string} - string exclusive of the start and end delimiters
     */
    function between(str, startString, endString) {
        if (!isNullOrWhitespace(str)) {
            let beginAt = str.indexOf(startString);
            if (beginAt >= 0) {
                beginAt += startString.length;
                let endAt = -1;
                if (!isNullOrWhitespace(endString)) {
                    endAt = str.indexOf(endString, beginAt + 1);
                }
                if (beginAt >= 0 && endAt > 0 && endAt > beginAt) {
                    return str.substr(beginAt, endAt - beginAt);
                } else if (beginAt >= 0 && endAt === -1) {
                    return str.substr(beginAt);
                }
            }
        }
        return '';
    }

    /**
     * Save check to see if a string is a valid number
     * @param {string} n - string to check for a valid number
     * @returns {bool} - true if n is a valid number
     */
    function isNumeric(n) {
        checkNumber(n, 'isNumeric');

        return !isNaN(parseFloat(n)) && isFinite(n);
    }

    /**
     * Save check to see if a string is a valid number  And removes any commas
     * @param {string} n - string to check for a valid number
     * @returns {bool} - true if n is a valid number
     */
    function isCleanNumeric(n) {
        let cleanedNumber = cleanNumber(n);
        return !isNaN(parseFloat(cleanedNumber)) && isFinite(cleanedNumber);
    }

    /**
     * Safe parse of a string to a float
     * @param {string} number - string to convert to a float
     */
    function getFloat(number) {
        checkNumber(number, 'getFloat');

        return isNaN(parseFloat(number)) ? 0.0 : parseFloat(number);
    }

    /**
     * Safe parse of a string to a float
     * @param {string} number - string to convert to a float. And removes any commas
     */
    function getCleanFloat(number) {
        let cleanedNumber = cleanNumber(number);
        return isNaN(parseFloat(cleanedNumber)) ? 0.0 : parseFloat(cleanedNumber);
    }

    /**
     * Safe parse of a string to a float
     * @param {string} number - string to convert to a float. And removes any commas
     */
    function toFloat(number) {
        let cleanedNumber = cleanNumber(number);
        return isNaN(parseFloat(cleanedNumber)) ? 0.0 : parseFloat(cleanedNumber);
    }

    /**
     * Safe parse of a string to an integer. If the entire string is not a valid integer it will return zero
     * @param {string} number - string to convert to an integer
     */
    function getInt(number) {
        checkNumber(number, 'getInt');

        let result = 0;
        if (isNumeric(number)) {
            result = parseInt(number);
        }
        return result;
    }

    /**
     * Safe parse of a string to an integer. If the entire string is not a valid integer it will return zero. And removes any commas
     * @param {string} number - string to convert to an integer
     */
    function getCleanInt(number) {
        let result = 0;
        if (isCleanNumeric(number)) {
            result = parseInt(cleanNumber(number));
        }
        return result;
    }

    /**
     * Save parse of a string to an integer. like parseInt but guarantees an integer return
     * @param {string} inputString - string to convert to an integer
     */
    function toInt(inputString) {
        let result = 0;
        if (isCleanNumeric(inputString)) {
            result = parseInt(cleanNumber(inputString));
        }
        return result;
    }

    /**
     * Checks for commas in a string and logs an AUDIT if found
     * @param {string} str - string to chech for commas
     * @param {string} conversionFunctionName - calling function name
     * @returns {void}
     */
    function checkNumber(str, conversionFunctionName) {
        if (str && typeof str === 'string' && str.indexOf(',') >= 0) {
            wpeErrorLog({
                message: `Conversion Function Received a Comma: ${str} in ${conversionFunctionName}`,
                location: `wpe_restlet_utils-checkNumber`,
                level: 'Audit'
            });
        }
    }

    /**
     * Rounds a number to the specified number of decimal places
     * @param {number} value - value to round
     * @param {integer} decimals - number of significant decimals
     */
    function round(value, decimals) {
        if (typeof decimals === 'undefined' || +decimals === 0) {
            return Math.round(value);
        }
        let calcValue = +value;
        let calcDecimals = +decimals;
        if (isNaN(calcValue) || !(typeof calcDecimals === 'number' && calcDecimals % 1 === 0)) {
            return NaN;
        }
        // Shift
        calcValue = calcValue.toString().split('e');
        calcValue = Math.round(+(calcValue[0] + 'e' + (calcValue[1] ? +calcValue[1] + calcDecimals : calcDecimals)));
        // Shift back
        calcValue = calcValue.toString().split('e');
        return +(calcValue[0] + 'e' + (calcValue[1] ? +calcValue[1] - calcDecimals : -calcDecimals));
    }

    /**
     *
     * @param {string} orginalString - string that will be appended
     * @param {string} stringToAppend - string to append to originalString
     * @param {string} lineDelimiter - delimiter to be placed between originalString and stringToAppend (defaults to \n)
     */
    function append(orginalString, stringToAppend, lineDelimiter) {
        //log.audit('append parameters', 'orginalString = ' + orginalString + '  ' + 'stringToAppend = ' + stringToAppend + '  ' +  'lineDelimiter = ' + lineDelimiter );
        let delimiter = lineDelimiter;
        if (isNullOrWhitespace(orginalString)) {
            return stringToAppend;
        } else {
            if (isNullOrWhitespace(delimiter)) {
                delimiter = '\n';
            }
            return orginalString + delimiter + stringToAppend;
        }
    }

    /** Get a nested property from an object without returning any errors.
     * If the property or property chain doesn't exist, undefined is returned.
     * Property names with spaces may use either dot or bracket "[]" notation.
     * Note that bracketed property names without surrounding quotes will fail the lookup.
     *      e.g. embedded variables are not supported.
     * @param {object} obj The object to check
     * @param {string} property The property or property chain to get (e.g. obj.prop1.prop1a or obj['prop1'].prop2)
     * @returns {*|undefined} The value of the objects property or undefined if the property doesn't exist
     *
     * reference: https://it.knightnet.org.uk/kb/node-js/get-properties/
     */
    function getProperty(obj, property) {
        if (typeof obj !== 'object') {
            throw new Error('getProperty: obj is not an object');
        }
        if (typeof property !== 'string') {
            throw new Error('getProperty: property is not a string');
        }

        // Replace [] notation with dot notation
        let propertyValue = property.replace(/\[["'`](.*)["'`]\]/g, '.$1');

        return propertyValue.split('.').reduce(function (prev, curr) {
            return prev ? prev[curr] : undefined;
        }, obj || '');
    }

    function getSubscriptionTotalFromSubscriptionId(subscriptionIdIn) {
        let subscriptionId = getInt(subscriptionIdIn);

        if (subscriptionId > 0) {
            let subscriptionRecord = record.load({
                type: 'subscription',
                id: subscriptionId,
                isDynamic: false
            });

            if (subscriptionRecord && subscriptionRecord.id) {
                log.debug('subscriptionRecord', subscriptionRecord);
                let priceBook = subscriptionRecord.getValue({ fieldId: 'pricebook' });
                log.debug('priceBook', priceBook);

                if (priceBook) {
                    return getSubscriptionoTotalFromPriceBook(priceBook);
                }
            }
        }
        return 0;
    }

    function getSubscriptionoTotalFromPriceBook(priceBook) {
        let newCost = [];
        let htmlString;
        let stringer;
        let stringer1;
        let stringer2;
        let floatValue;
        let sum = 0;
        search
            .create({
                type: 'pricebook',
                filters: [
                    ['internalid', 'anyof', priceBook],
                    'AND',
                    ['type', 'is', 'Recurring'],
                    'AND',
                    ['formulatext: {isrequired}', 'startswith', 't']
                ],
                columns: [search.createColumn({ name: 'price', label: 'Price' })]
            })
            .run()
            .each(function (result) {
                htmlString = result.getValue({ name: 'price' });
                stringer = htmlString.replace(/(<([^>]+)>)/gi, '');
                stringer1 = stringer.replace('Above&nbsp0:$', '');
                stringer1 = stringer1.replace('Above&nbsp0:£', '');
                stringer1 = stringer1.replace('Above&nbsp0:€', '');
                stringer2 = stringer1.replace(',', '');
                floatValue = getFloat(stringer2);
                newCost.push(floatValue);

                return true;
            });

        sum = newCost.reduce(function (a, b) {
            return a + b;
        }, 0);
        log.debug('sum', sum);
        if (isNumeric(sum)) {
            // always return a whole dollar amount
            sum = round(sum);
        }
        return sum;
    }

    function getCategoryPaymentMethods(categoryIdIn) {
        let categoryId = getInt(categoryIdIn);

        if (categoryId > 0) {
            let paymentMethods = [];
            let paymentMethod = '';
            search
                .create({
                    type: 'customrecord_wpe_cust_cat_payment_method',
                    filters: [['custrecord_wpe_category', 'anyof', categoryId]],
                    columns: [
                        search.createColumn({ name: 'custrecord_wpe_payment_methods', label: 'Payment Methods' }),
                        search.createColumn({ name: 'internalid', label: 'Internal Id' })
                    ]
                })
                .run()
                .each(function (result) {
                    paymentMethod = result.getValue({ name: 'custrecord_wpe_payment_methods' });
                    //let internalId = result.getValue({ name: 'internalid' });
                    log.debug({ title: 'paymentMethod', details: JSON.stringify(paymentMethod) });
                    for (let i = 0; i < paymentMethod.length; i++) {
                        // TODO: how could this be more than one value
                        if (parse(paymentMethod[i]) !== ',') {
                            paymentMethods.push(paymentMethod[i]);
                        }
                    }

                    return true;
                });

            return paymentMethods;
        }
        return 0;
    }

    function deleteCategoryExtentionRec(paymentMethods, categoryIdIn) {
        try {
            let categoryId = getInt(categoryIdIn);

            if (categoryId > 0) {
                log.debug({ title: 'paymentMethods delete ', details: JSON.stringify(paymentMethods) });
                let paymentMethodId = '';
                let internalId = '';
                let paymentMethodCheck = false;
                search
                    .create({
                        type: 'customrecord_wpe_cust_cat_payment_method',
                        filters: [['custrecord_wpe_category', 'anyof', categoryId]],
                        columns: [
                            search.createColumn({ name: 'custrecord_wpe_payment_methods', label: 'Payment Methods' }),
                            search.createColumn({ name: 'internalid', label: 'Internal Id' })
                        ]
                    })
                    .run()
                    .each(function (result) {
                        let paymentMethodIds = result.getValue({ name: 'custrecord_wpe_payment_methods' });
                        log.debug({ title: 'paymentMethod id length ', details: paymentMethodIds });
                        internalId = result.getValue({ name: 'internalid' });
                        log.debug({ title: 'paymentMethod id ', details: paymentMethodId }); // TODO: How could this not be ''
                        paymentMethodCheck = false;
                        if (paymentMethodIds.length > 0) {
                            for (let m = 0; m < paymentMethodIds.length; m++) {
                                if (paymentMethods[m] == paymentMethodId) {
                                    paymentMethodCheck = true;
                                }
                            }

                            if (!paymentMethodCheck) {
                                log.debug({
                                    title: 'paymentMethod to delete',
                                    details: JSON.stringify(paymentMethodId)
                                });
                                record.delete({
                                    type: 'customrecord_wpe_cust_cat_payment_method',
                                    id: internalId
                                });
                            }
                        }
                        return true;
                    });

                return paymentMethods;
            }
        } catch (ex) {
            log.error('Error deleting category payment method extention', ex);
        }
        return 0;
    }

    function createCategoryExtentionRec(custCatField, categoryId, custCatName) {
        try {
            if (categoryId) {
                let extentionRec = record.create({
                    type: 'customrecord_wpe_cust_cat_payment_method',
                    isDynamic: false
                });

                extentionRec.setValue('custrecord_wpe_payment_methods', custCatField);
                extentionRec.setValue('name', custCatName);
                extentionRec.setValue('custrecord_wpe_category', categoryId);

                let savedExtentionRec = extentionRec.save();
                log.debug('savedExtentionRec', savedExtentionRec);
            }
        } catch (ex) {
            log.error('error creating category extention rec', ex);
        }
    }

    function updateCategoryExtentionRec(extRecId, custCatFieldVals) {
        try {
            log.debug('extRecId', extRecId);
            let extentionRec = record.load({
                type: 'customrecord_wpe_cust_cat_payment_method',
                id: extRecId,
                isDynamic: false
            });

            extentionRec.setValue('custrecord_wpe_payment_methods', custCatFieldVals);

            let savedExtentionRec = extentionRec.save();
            log.debug('savedExtentionRec', savedExtentionRec);
        } catch (ex) {
            log.error('error creating category extention rec', ex);
        }
    }

    /**
     * Given a pricebook term internal id, caluclates the total subsciption annual price
     * @param {int} frequency - pricebook term internal id
     * @param {number} total - total subscription value
     * @returns {number} total annual price
     */
    function convertToAnnualTotal(frequency, total) {
        let totalAnnualValue = 0;
        if (frequency && getInt(frequency) > 0) {
            if (getFloat(total) > 0) {
                try {
                    let subscriptionTermId = convertPriceBookTermToSubscriptionTerm(frequency);
                    let periods = getMonthlyTermDivisorFromInitialTerm(subscriptionTermId);
                    let newRecurring = total / periods;
                    let totalValue = newRecurring * 12;
                    totalAnnualValue = round(totalValue, 2);
                } catch (ex) {
                    wpeErrorLog({
                        message: ` error calculating convertToAnnualTotal: ${error.message}`,
                        callStack: `${error.stack || ''}`,
                        location: 'wpe_restlet_utils-convertToAnnualTotal-Catch',
                        level: 'exception'
                    });
                }
            }
        }
        return totalAnnualValue;
    }

    function addDays(date, days) {
        let result = new Date(date);
        result.setDate(result.getDate() + days);
        return result;
    }

    function addHours(date, hours) {
        let result = new Date(date);
        result.setHours(result.getHours() + hours);
        return result;
    }

    function addMinutes(date, minutes) {
        let result = new Date(date);
        result.setHours(result.getMinutes() + minutes);
        return result;
    }

    function getFilesFromFileCabinet(folderId) {
        let files = [];
        if (folderId) {
            let fileSearchObj = search.create({
                type: 'file',
                filters: [['folder', 'anyof', folderId]],
                columns: [
                    search.createColumn({ name: 'name', sort: search.Sort.ASC, label: 'Name' }),
                    search.createColumn({ name: 'folder', label: 'Folder' }),
                    search.createColumn({ name: 'documentsize', label: 'Size (KB)' }),
                    search.createColumn({ name: 'url', label: 'URL' }),
                    search.createColumn({ name: 'created', label: 'Date Created' }),
                    search.createColumn({ name: 'modified', label: 'Last Modified' }),
                    search.createColumn({ name: 'filetype', label: 'Type' }),
                    search.createColumn({ name: 'isavailable' }),
                    search.createColumn({ name: 'availablewithoutlogin' }),
                    search.createColumn({ name: 'description' }),
                    search.createColumn({ name: 'hostedpath' }),
                    search.createColumn({ name: 'internalid' }),
                    search.createColumn({ name: 'owner' })
                ]
            });
            //var searchResultCount = fileSearchObj.runPaged().count;
            //log.debug("fileSearchObj result count",searchResultCount);
            let fileObj = null;
            let fileFolderId = null;
            let pagedData = fileSearchObj.runPaged();
            pagedData.pageRanges.forEach(function (pageRange) {
                let myPage = pagedData.fetch({ index: pageRange.index });
                myPage.data.forEach(function (result) {
                    fileFolderId = parse(result.getValue({ name: 'folder' }));
                    if (getInt(fileFolderId) === getInt(folderId)) {
                        log.debug('result', JSON.stringify(result));
                        fileObj = {};
                        fileObj.name = parse(result.getValue({ name: 'name' }));
                        fileObj.isavailable = parse(result.getValue({ name: 'isavailable' }));
                        fileObj.availablewithoutlogin = parse(result.getValue({ name: 'availablewithoutlogin' }));
                        fileObj.created = parse(result.getValue({ name: 'created' }));
                        fileObj.description = parse(result.getValue({ name: 'description' }));
                        fileObj.folder = parse(result.getValue({ name: 'folder' }));
                        fileObj.hostedpath = parse(result.getValue({ name: 'hostedpath' }));
                        fileObj.internalid = parse(result.getValue({ name: 'internalid' }));
                        fileObj.owner = parse(result.getValue({ name: 'owner' }));
                        fileObj.documentsize = parse(result.getValue({ name: 'documentsize' }));
                        fileObj.filetype = parse(result.getValue({ name: 'filetype' }));
                        fileObj.url = parse(result.getValue({ name: 'url' }));
                        files.push(fileObj);
                    }
                    return true;
                });
            });
        }
        return files;
    }

    function getSubFoldersFromFileCabinet(folderId) {
        let files = [];
        let folderSearchObject = search.create({
            type: 'folder',
            filters: [['parent', 'anyof', folderId]],
            columns: ['name', 'interalid']
        });
        let fileObj = null;
        folderSearchObject.run().each(function (result) {
            log.debug('result', JSON.stringify(result));
            fileObj = {};
            fileObj.name = parse(result.getValue({ name: 'name' }));
            fileObj.internalid = parse(result.getValue({ name: 'internalid' }));
            files.push(fileObj);
            return false;
        });
        return files;
    }

    function getSubFolderByName(folderId, folderName) {
        let foldersearch = getSubFoldersFromFileCabinet(folderId);
        if (foldersearch) {
            for (let i = 0; i < foldersearch.length; i++) {
                if (parse(foldersearch[i].getValue('name')) === folderName) {
                    return foldersearch[i].id;
                }
            }
        }
        return null;
    }

    /**
     * Updates Subscription MRR Fields values
     * @param {object} subscriptionChangeOrderRecord - Subscription Change Order record
     */
    function updateSubscriptionMRRFields(subscriptionChangeOrderRecord) {
        let subscriptionMrrChanged = false;
        let wpeErrorLogContext = 'wpe_restlet_utils-updateSubscriptionMRRFields';
        let logger = { subscriptionChangeOrderRecord };
        let subscriptionId = null;
        let subscriptionChangeOrderId = 0;
        try {
            if (subscriptionChangeOrderRecord) {
                subscriptionId = subscriptionChangeOrderRecord.getValue('subscription');
                let customerId = subscriptionChangeOrderRecord.getValue('customer');
                let subscriptionChangeOrderStatus = subscriptionChangeOrderRecord.getValue(
                    'subscriptionchangeorderstatus'
                );
                logger.subscriptionchangeorderstatus = subscriptionChangeOrderStatus;

                if (subscriptionChangeOrderStatus !== 'VOIDED') {
                    subscriptionChangeOrderId = subscriptionChangeOrderRecord.id;
                }

                logger.subcriptionId = subscriptionId;
                logger.customerId = customerId;
                logger.subscriptionChangeOrderId = subscriptionChangeOrderId;
                if (getInt(subscriptionId) > 0) {
                    let { totalMrr, totalLocalMrr, exchangeRate } = updateSubscriptionLineMrr(subscriptionId);
                    logger.totalMrr = totalMrr;

                    let subscriptionFields = search.lookupFields({
                        type: 'subscription',
                        id: subscriptionId,
                        columns: [
                            'currency',
                            'customer',
                            'custrecord_wpe_project',
                            'custrecord_wpe_subscription_mrr',
                            'custrecord_wpe_local_subscription_mrr',
                            'defaultrenewalterm',
                            'location',
                            'startdate',
                            'status',
                            'subscriptionplan',
                            'custrecord_wpe_subscription_project_mrr'
                        ]
                    });
                    logger.subscriptionFields = `subscriptionFields: ${JSON.stringify(subscriptionFields, null, 2)}`;

                    let currentSubscriptionMrr;
                    let isProject = parseBool(subscriptionFields.custrecord_wpe_project);
                    if (!isProject) {
                        currentSubscriptionMrr = getFloat(subscriptionFields.custrecord_wpe_subscription_mrr);
                    } else {
                        currentSubscriptionMrr = getFloat(subscriptionFields.custrecord_wpe_subscription_project_mrr);
                    }

                    let currentSubscriptionLocalMrr = getFloat(
                        subscriptionFields.custrecord_wpe_local_subscription_mrr
                    );
                    let subscriptionStartDate = parse(subscriptionFields.startdate);

                    logger.currentSubscriptionMrr = `totalMrr: ${totalMrr} currentMrr: ${currentSubscriptionMrr}  startdate: ${subscriptionStartDate}`;

                    if (currentSubscriptionMrr !== totalMrr) {
                        subscriptionMrrChanged = updateSubscriptionMrr(
                            subscriptionId,
                            totalMrr,
                            totalLocalMrr,
                            exchangeRate
                        );
                    }
                    let customerMrr = updateCustomerMrr(customerId);
                    logger.customerMrr = customerMrr;
                    logger.exchangeRate = exchangeRate;
                    logger.statusMessage = `Processing subscriptionId ${subscriptionId} setting customer mrr to ${customerMrr} ${
                        exchangeRate === 1 ? '' : 'with exchangeRate: ' + exchangeRate
                    }`;
                    wpeLog({
                        message: `Processing subscriptionId ${subscriptionId} setting customer mrr to ${customerMrr} ${
                            exchangeRate === 1 ? '' : 'with exchangeRate: ' + exchangeRate
                        }`,
                        context: wpeErrorLogContext,
                        logLevel: 'information',
                        entityId: customerId
                    });
                    logger.subscriptionMrrChanged = subscriptionMrrChanged;

                    if (subscriptionMrrChanged) {
                        let mrrLogAuditId = getMRRAuditLogValues(
                            subscriptionId,
                            currentSubscriptionMrr,
                            currentSubscriptionLocalMrr,
                            totalMrr,
                            totalLocalMrr,
                            exchangeRate,
                            customerId,
                            subscriptionFields.subscriptionplan[0].value,
                            subscriptionFields.subscriptionplan[0].text,
                            subscriptionFields.defaultrenewalterm[0].text,
                            subscriptionFields.currency[0].value,
                            subscriptionFields.status[0].value,
                            subscriptionFields.location[0].value,
                            parse(subscriptionFields.custrecord_wpe_project),
                            subscriptionStartDate,
                            subscriptionChangeOrderId
                        );
                        logger.mrrLogAuditId = mrrLogAuditId;
                    } else {
                        logger.subscriptionMrrChanged = `updateSubscriptionMRRFields: subscriptionId ${subscriptionId} mrrTotal ${totalMrr} did not change from currentSubscriptionMrr ${currentSubscriptionMrr}`;
                    }
                } else {
                    throw new Error(
                        `updateSubscriptionMRRFields: subscriptionId is invalid or not provided: ${subscriptionId}`
                    );
                }
            } else {
                throw new Error('updateSubscriptionMRRFields: subscriptionChangeOrderRecord is undefined');
            }
            wpeErrorLog({
                message: 'Entering/Leaving ' + wpeErrorLogContext + ` subscriptionId: ${subscriptionId} - LOGGING`,
                location: wpeErrorLogContext,
                level: 'trace',
                data: JSON.stringify(logger, null, 2)
            });
        } catch (error) {
            wpeErrorLog({
                message: `${error.message} subscriptionId: ${subscriptionId} LOGGING`,
                callStack: `${error.stack || ''}`,
                location: wpeErrorLogContext + '-Catch',
                level: 'exception',
                data: JSON.stringify(logger, null, 2)
            });
        }
    }

    /**
     *
     * @param {int|string}  subscriptionId - subscription Internal Id
     * @param {float}       mrrTotal - new subscription mrr
     * @param {float}       totalLocalMRR - subscription local mrr
     * @param {float}       exchangeRate - subscription exchange rate
     * @returns subscriptionMRRChanged - true if the mrrTotal does not equal the new subscription MRR
     */
    function updateSubscriptionMrr(subscriptionId, mrrTotal = 0, totalLocalMRR = 0, exchangeRate) {
        let wpeErrorLogContext = 'wpe_restlet_utils-updateSubscriptionMrr';
        let logger = { subscriptionId, mrrTotal, totalLocalMRR, exchangeRate };
        try {
            let mrrTotalValue = getFloat(mrrTotal);

            let subscriptionMrrChanged = false;
            let mrrOld;
            if (getInt(subscriptionId) > 0) {
                let isProject;
                let subscriptionRecord = record.load({
                    type: record.Type.SUBSCRIPTION,
                    id: subscriptionId
                });
                isProject = parseBool(
                    subscriptionRecord.getValue({
                        fieldId: 'custrecord_wpe_project'
                    })
                );
                logger.isProject = isProject;
                if (!isProject) {
                    mrrOld = subscriptionRecord.getValue({ fieldId: 'custrecord_wpe_subscription_mrr' });
                } else {
                    mrrOld = subscriptionRecord.getValue({ fieldId: 'custrecord_wpe_subscription_project_mrr' });
                }
                logger.mrrOld = mrrOld;

                if (mrrOld !== mrrTotalValue) {
                    subscriptionMrrChanged = true;
                    logger.subscriptionMrrChanged = `MRR Changed for ${subscriptionId}`;

                    if (isProject) {
                        subscriptionRecord.setValue({
                            fieldId: 'custrecord_wpe_subscription_project_mrr',
                            value: mrrTotalValue
                        });
                    } else {
                        subscriptionRecord.setValue({
                            fieldId: 'custrecord_wpe_subscription_mrr',
                            value: mrrTotal
                        });
                        subscriptionRecord.setValue({
                            fieldId: 'custrecord_wpe_local_subscription_mrr',
                            value: totalLocalMRR
                        });
                        wpeLog({
                            message: `updating custrecord_wpe_subscription_mrr to ${mrrTotal} ${
                                exchangeRate === 1 ? '' : 'with exchangeRate: ' + exchangeRate
                            }`,
                            context: 'wpe_restlet_utils-updateSubscriptionMrr',
                            level: 'information',
                            subscriptionId: subscriptionId
                        });
                    }
                    subscriptionRecord.save();
                }
            }
            wpeErrorLog({
                message: 'Entering/Leaving ' + wpeErrorLogContext + ` subscriptionId: ${subscriptionId} - LOGGING`,
                location: wpeErrorLogContext,
                level: 'trace',
                data: JSON.stringify(logger, null, 2)
            });

            return subscriptionMrrChanged;
        } catch (error) {
            wpeErrorLog({
                message: `${error.message} subscriptionId: ${subscriptionId} LOGGING`,
                callStack: `${error.stack || ''}`,
                location: wpeErrorLogContext + '-Catch',
                level: 'exception',
                data: JSON.stringify(logger, null, 2)
            });
        }
    }

    /**
     *
     * @param {int|string} customerId - customer internal id
     * @returns new customer mrr
     */
    function updateCustomerMrr(customerId) {
        let wpeErrorLogContext = 'wpe_restlet_utils-updateCustomerMrr';
        let customerMrr = 0;
        let localCustomerMrr = 0;
        if (getInt(customerId) > 0) {
            let queryResultSet;
            let queryResultsObj;

            let sql;
            try {
                sql = `SELECT SUM(custrecord_wpe_subscription_mrr) AS customerMRR, SUM(custrecord_wpe_local_subscription_mrr) AS customerLocalMRR, currency.symbol, subscription.startdate AS startdate, currency.id
                    FROM subscription
                    INNER JOIN currency ON subscription.currency = currency.id
                    WHERE customer = ${customerId}
                    AND billingsubscriptionstatus = 'ACTIVE'
                    GROUP BY currency.symbol, subscription.startdate, currency.id`;

                // Run the query
                queryResultSet = query.runSuiteQL({ query: sql });
                queryResultsObj = queryResultSet.asMappedResults();

                wpeErrorLog({
                    message: `queryResultsObj: ${JSON.stringify(queryResultsObj, null, 2)}`,
                    request: `${JSON.stringify(queryResultsObj, null, 2)}`,
                    location: wpeErrorLogContext
                });

                if (queryResultsObj.length > 0) {
                    customerMrr = getFloat(queryResultsObj[0].customermrr);
                    localCustomerMrr = getFloat(queryResultsObj[0].customerlocalmrr);
                }

                record.submitFields({
                    type: record.Type.CUSTOMER,
                    id: customerId,
                    values: {
                        custentity_mrr: customerMrr,
                        custentity_wpe_local_mrr: localCustomerMrr
                    }
                });
            } catch (ex) {
                wpeErrorLog({
                    message: ` ${error.message}`,
                    callStack: `${error.stack || ''}`,
                    location: wpeErrorLogContext + '-Catch',
                    level: 'exception'
                });
            }
            return customerMrr;
        }
    }

    /**
     * Updates the MRR (Monthly Recurring Revenue) for subscription lines.
     *
     * @param   {number|string}   subscriptionId - Internal Id of the Subscription
     * @param   {bool}            activeOnly - if true (default), it will only update active subscription lines
     * @returns {Object} - An object containing the updated MRR, total local MRR, and exchange rate.
     *          {float}    .totalMrr
     *          {float}    .totalLocalMrr
     *          {float}    .exchangeRate
     */
    function updateSubscriptionLineMrr(subscriptionId, activeOnly = true) {
        let wpeErrorLogContext = 'wpe_restlet_utils-updateSubscriptionLineMrr';
        let totalMrr = 0;
        let totalLocalMrr = 0;
        let exchangeRate = 1;
        let wpeErrorLogLines = [];
        if (getInt(subscriptionId) > 0) {
            try {
                let subscriptionlineSearchObj = search.create({
                    type: 'subscriptionline',
                    filters: [['subscription', 'anyof', subscriptionId], 'AND', ['subscriptionlinetype', 'anyof', '2']],
                    columns: [
                        search.createColumn({ name: 'subscriptionlinetype' }),
                        search.createColumn({ name: 'status' }),
                        search.createColumn({
                            name: 'defaultrenewalterm',
                            join: 'subscription'
                        }),
                        search.createColumn({ name: 'recurringamount' }),
                        search.createColumn({ name: 'custrecord_wpe_subscription_line_mrr' }),
                        search.createColumn({
                            name: 'currency',
                            join: 'subscription'
                        })
                    ]
                });
                let monthlyTermDivisor;
                let subsciptionCurrency;
                let lineMRR = 0;
                let localLineMrr = 0;
                let subscriptionLineRecord;
                let subscriptionLineStatus;
                let subsciptionLineRecurringAmount;
                let subsciptionLineMRR;
                let index = 0;
                let currencySymbol = '';
                let sql = '';
                let currencyQueryResultsObj = null;
                let conversionQueryResultsObj = null;

                subscriptionlineSearchObj.run().each(function (result) {
                    // Looking for the initial term and currency of the subscription that could be searched only for the first time
                    if (index === 0) {
                        monthlyTermDivisor = getMonthlyTermDivisorFromInitialTerm(
                            result.getValue({ name: 'defaultrenewalterm', join: 'subscription' })
                        );

                        subsciptionCurrency = result.getValue({ name: 'currency', join: 'subscription' });

                        if (subsciptionCurrency !== 1 && currencySymbol === '') {
                            //USD
                            sql = `select symbol from currency where currency.id = ${subsciptionCurrency}`;
                            currencyQueryResultsObj = runQuery(sql);

                            if (currencyQueryResultsObj && currencyQueryResultsObj.length > 0) {
                                currencySymbol = currencyQueryResultsObj[0].symbol;
                            }

                            sql = `select custrecord_wpe_static_conversion_rate from CUSTOMRECORD_WPE_STATIC_CURRENCY_CONVERS
                                        where name = '${currencySymbol}'`;

                            conversionQueryResultsObj = runQuery(sql);
                            if (conversionQueryResultsObj && conversionQueryResultsObj.length > 0) {
                                exchangeRate = getFloat(
                                    conversionQueryResultsObj[0].custrecord_wpe_static_conversion_rate
                                );
                            }
                        }
                    }
                    subscriptionLineStatus = result.getValue({ name: 'status' });
                    subsciptionLineRecurringAmount = result.getValue({ name: 'recurringamount' });

                    subsciptionLineMRR = round(
                        getFloat(result.getValue({ name: 'custrecord_wpe_subscription_line_mrr' })),
                        2
                    );
                    if (!activeOnly || subscriptionLineStatus.toUpperCase() === 'ACTIVE') {
                        lineMRR = round(getFloat(subsciptionLineRecurringAmount) / monthlyTermDivisor, 2);
                        localLineMrr = lineMRR;
                        lineMRR = round(lineMRR / exchangeRate, 2);
                        wpeErrorLogLines.push(`lineMRR: ${lineMRR}`);
                    } else {
                        lineMRR = 0;
                    }
                    if (lineMRR !== subsciptionLineMRR) {
                        subscriptionLineRecord = record.load({
                            // Code Review: why load (number of items) records?? // Can not update on the subscription
                            type: record.Type.SUBSCRIPTION_LINE,
                            id: result.id
                        });

                        subscriptionLineRecord.setValue({
                            fieldId: 'custrecord_wpe_subscription_line_mrr',
                            value: lineMRR
                        });
                        subscriptionLineRecord.save();
                        if (getFloat(subsciptionLineMRR) > 0) {
                            // Only add the log if the previous value > 0
                            wpeLog({
                                message: `subscriptionId: ${subscriptionId} updating line ${
                                    result.id
                                }  from ${subsciptionLineMRR} to ${lineMRR}
                                    recurringAmount: ${getFloat(subsciptionLineRecurringAmount)},
                                    monthlyDivisor: ${monthlyTermDivisor}, exchangeRate: ${exchangeRate}`,
                                context: wpeErrorLogContext,
                                subscriptionId: subscriptionId,
                                level: 'debug'
                            });
                        }
                    }
                    totalLocalMrr += localLineMrr;
                    totalMrr += lineMRR;
                    index++;
                    return true;
                });
            } catch (error) {
                wpeErrorLog({
                    message: `Error message: ${error.message}`,
                    callStack: `${error.stack || ''}`,
                    location: wpeErrorLogContext + '-Catch',
                    request: `${JSON.stringify(wpeErrorLogLines, null, 2)}`,
                    level: 'exception',
                    subscription: subscriptionId
                });
            }
        }

        log.debug(
            `subscriptionId: ${subscriptionId} updating MRR to ${totalMrr}`,
            JSON.stringify(wpeErrorLogLines, null, 2)
        );

        return { totalMrr, totalLocalMrr, exchangeRate };
    }

    /**
     * Retrieves the MRR (Monthly Recurring Revenue) audit log values for a subscription.
     *
     * @param {string} subscriptionId - The ID of the subscription.
     * @param {number} mrrOld - The old MRR value.
     * @param {number} currentSubscriptionLocalMrr - The current local MRR value.
     * @param {number} mrrNew - The new MRR value.
     * @param {number} localMrr - The local MRR value.
     * @param {number} rate - The exchange rate.
     * @param {string} customerId - The ID of the customer.
     * @param {string} subscriptionPlanId - The ID of the subscription plan.
     * @param {string} subscriptionPlanName - The name of the subscription plan.
     * @param {string} defaultRenewalTermName - The name of the default renewal term.
     * @param {string} currencyId - The ID of the currency.
     * @param {string} subscriptionStatus - The status of the subscription.
     * @param {string} locationId - The ID of the location.
     * @param {string} project - The project associated with the subscription.
     * @param {string} subscriptionStartDate - The start date of the subscription.
     * @param {number} subscriptionChangeOrderId - The ID of the subscription change order.
     * @returns {number} - The ID of the MRR audit log.
     */
    function getMRRAuditLogValues(
        subscriptionId,
        mrrOld,
        currentSubscriptionLocalMrr,
        mrrNew,
        localMrr,
        rate,
        customerId,
        subscriptionPlanId,
        subscriptionPlanName,
        defaultRenewalTermName,
        currencyId,
        subscriptionStatus,
        locationId,
        project,
        subscriptionStartDate,
        subscriptionChangeOrderId
    ) {
        let wpeErrorLogContext = 'wpe_restlet_utils-getMRRAuditLogValues';
        let mrrAuditFields = {
            subscriptionId: '',
            subscriptionStatus: '',
            customerId: '',
            fullName: '',
            subscriptionPlanId: '',
            subscriptionPlanName: '',
            exchangeRate: '',
            subscriptionMrrOld: '',
            subscriptionMrrNew: '',
            subscriptionMrrDelta: '',
            subscriptionMrrOldUSD: '',
            subscriptionMrrNewUSD: '',
            subscriptionMrrDeltaUSD: '',
            frequency: '',
            currencyId: '',
            region: '',
            locationId: '',
            currencyIsUSD: '',
            countryId: '',
            appliedDiscountId: '',
            movementReasonName: '',
            project: '',
            subscriptionChangeOrderId: ''
        };
        wpeErrorLog({
            message: 'Entering ' + wpeErrorLogContext,
            data: `subscriptionId: ${subscriptionId}
            mrrOld: ${mrrOld}
            mrrNew: ${mrrNew},
            customerId ${customerId},
            subscriptionPlanId: ${subscriptionPlanId}
            subscriptionPlanName: ${subscriptionPlanName},
            defaultRenewalTermName: ${defaultRenewalTermName},
            currencyId: ${currencyId}
            subscriptionStatus: ${subscriptionStatus}
            locationId: ${locationId}
            project: ${project}
            subscriptionStartDate: ${subscriptionStartDate}`,
            location: wpeErrorLogContext,
            level: 'trace'
        });
        let mrrAuditLogId = 0;
        try {
            let esmConfig = new EsmConfig();
            let countryData = '';
            let currencyData = '';
            if (mrrNew !== mrrOld) {
                mrrAuditFields.subscriptionId = subscriptionId;
                mrrAuditFields.customerId = getInt(customerId);
                mrrAuditFields.fullName = getCompanyName(mrrAuditFields.customerId);
                mrrAuditFields.subscriptionPlanId = getInt(subscriptionPlanId);
                mrrAuditFields.subscriptionPlanName = parse(subscriptionPlanName);
                mrrAuditFields.subscriptionMrrNew = mrrNew;
                mrrAuditFields.subscriptionMrrOld = mrrOld;
                mrrAuditFields.frequency = parse(defaultRenewalTermName);
                mrrAuditFields.currencyId = getInt(currencyId);
                mrrAuditFields.subscriptionStatus = parse(subscriptionStatus);
                mrrAuditFields.locationId = getInt(locationId);
                mrrAuditFields.appliedDiscountId = getAppliedDiscountId(mrrAuditFields.subscriptionId);
                mrrAuditFields.movementReasonName = parse(getMovementReasonName(mrrAuditFields.subscriptionId));
                mrrAuditFields.project = project;
                if (!isNullOrWhitespace(subscriptionChangeOrderId)) {
                    mrrAuditFields.subscriptionChangeOrderId = getInt(subscriptionChangeOrderId);
                }
                if (mrrAuditFields.locationId > 0) {
                    let locationSearch = search.lookupFields({
                        type: 'location',
                        id: mrrAuditFields.locationId,
                        columns: 'country'
                    });
                    if (locationSearch.country.length > 0) {
                        mrrAuditFields.countryId = parse(locationSearch.country);
                        countryData = esmConfig.defaults.COUNTRY_INVOICE_DATA.get(parse(mrrAuditFields.countryId));
                        mrrAuditFields.region = countryData.REGION;
                    }
                }
                currencyData = esmConfig.defaults.DEFAULT_CURRENCY_LIST.get(parse(mrrAuditFields.currencyId));
                mrrAuditFields.currencyText = parse(currencyData.ISO_CODE);
                if (mrrAuditFields.currencyText === 'USD') {
                    mrrAuditFields.currencyIsUSD = true;
                    if (!isNullOrWhitespace(mrrAuditFields.subscriptionMrrNew)) {
                        //If MRR New is null we want to make sure it's null and not 0
                        mrrAuditFields.subscriptionMrrNewUSD = mrrAuditFields.subscriptionMrrNew;
                    }
                    if (!isNullOrWhitespace(mrrAuditFields.subscriptionMrrOld)) {
                        //If MRR Old is null we want to make sure it's null and not 0
                        mrrAuditFields.subscriptionMrrOldUSD = mrrAuditFields.subscriptionMrrOld;
                    }
                    mrrAuditFields.subscriptionMrrDeltaUSD = mrrAuditFields.subscriptionMrrDelta;

                    mrrAuditFields.subscriptionMrrDelta = round(
                        getFloat(mrrAuditFields.subscriptionMrrNew - getFloat(mrrAuditFields.subscriptionMrrOld)),
                        2
                    );
                    mrrAuditFields.exchangeRate = 1.0;
                } else {
                    if (!isNullOrWhitespace(mrrAuditFields.subscriptionMrrNew)) {
                        //If MRR New is null we want to make sure it's null and not 0
                        mrrAuditFields.subscriptionMrrNewUSD = mrrAuditFields.subscriptionMrrNew;
                        mrrAuditFields.subscriptionMrrNew = localMrr;

                        round(getFloat(mrrAuditFields.subscriptionMrrNew), 2);
                    }
                    if (!isNullOrWhitespace(mrrAuditFields.subscriptionMrrOld)) {
                        //If MRR Old is null we want to make sure it's null and not 0
                        mrrAuditFields.subscriptionMrrOldUSD = mrrAuditFields.subscriptionMrrOld;
                        mrrAuditFields.subscriptionMrrOld = getFloat(currentSubscriptionLocalMrr);
                    }
                    mrrAuditFields.subscriptionMrrDeltaUSD = round(
                        getFloat(mrrAuditFields.subscriptionMrrNewUSD - mrrAuditFields.subscriptionMrrOldUSD),
                        2
                    );

                    mrrAuditFields.subscriptionMrrDelta = round(
                        mrrAuditFields.subscriptionMrrNew - mrrAuditFields.subscriptionMrrOld,
                        2
                    );

                    mrrAuditFields.exchangeRate = rate;
                }

                callMrrLogAudit(
                    'customscript_wpe_log_audit_eventlet_sl',
                    'customdeploy_wpe_log_audit_eventlet_sl',
                    mrrAuditFields
                );
            }
        } catch (error) {
            wpeErrorLog({
                message: `Error preparing MRR Audit Data: ${error.message}`,
                location: 'wpe_restlet_utils-getMRRFields',
                level: 'Error',
                executionContext: parse(subscriptionId),
                callstack: error.stack.toString(),
                data: '',
                request: JSON.stringify(error),
                response: JSON.stringify(error.stack)
            });
            throw error;
        }
        return mrrAuditLogId;
    }

    /**
     * Calls the eventlet with the scriptId and deploymentId passing the request body
     * @param {string} scriptId - script Id for the suitelet
     * @param {string} deploymentId - deployment Id for the suitelet
     * @param {object} body the request body to send to the suitelet
     * @returns {object} httpResponse
     */
    function callMrrLogAudit(scriptId, deploymentId, body) {
        let wpeErrorLogContext = 'wpe_restlet_utils-callMrrLogAudit';
        let logger = { entering: wpeErrorLogContext };

        logger.scriptId = scriptId;
        logger.deploymentId = deploymentId;
        logger.body = body;
        let postResponse = '';
        try {
            if (!isNullOrWhitespace(scriptId) && !isNullOrWhitespace(deploymentId)) {
                let logAuditURL = url.resolveScript({
                    scriptId: scriptId,
                    deploymentId: deploymentId,
                    returnExternalUrl: true
                });

                let header = [];
                header['Content-Type'] = 'application/json';
                header['Accept'] = 'application/json';

                logger.logAuditURL = logAuditURL;
                logger.header = header;

                if (!isNullOrWhitespace(body)) {
                    postResponse = https.post({
                        header: header,
                        url: logAuditURL,
                        body: JSON.stringify(body)
                    });
                    logger.postResponse = postResponse;
                } else {
                    throw new Error(`Body field is missing. scriptId: ${scriptId} deploymentId: ${deploymentId}`);
                }
            } else {
                throw new Error(
                    `scriptId or deploymentId is missing. scriptId: ${scriptId} deploymentId: ${deploymentId}`
                );
            }
            wpeErrorLog({
                message:
                    'Entering/Leaving ' + wpeErrorLogContext + ` scriptId: ${scriptId} deploymentId: ${deploymentId}`,
                location: wpeErrorLogContext,
                level: 'trace',
                data: JSON.stringify(logger, null, 2)
            });
        } catch (error) {
            //If most recent MRR Audit Log on Customer does not match the new values, create an audit log retry
            let queryResults = runQuery(`select custrecord_wpe_mrr_changed_usd, custrecord_wpe_mrr_original_usd
                                        from customrecord_wpe_mrr_audit_log
                                        where custrecord_wpe_mrr_customer_id = ${body.customerId}
                                        order by custrecord_wpe_transaction_date desc`);
            logger.queryResults = queryResults;
            if (queryResults && queryResults.length > 0) {
                let mrrChangedUSD = getFloat(queryResults[0].custrecord_wpe_mrr_changed_usd);
                let mrrOriginalUSD = getFloat(queryResults[0].custrecord_wpe_mrr_original_usd);

                if (mrrChangedUSD !== body.subscriptionMrrNewUSD || mrrOriginalUSD !== body.subscriptionMrrOldUSD) {
                    createAuditLogRetry(body);
                    logger.auditLogRetry = 'Audit Log Retry Created';
                }
            } else {
                logger.queryResults = 'No MRR Audit Log found for the customer';
                createAuditLogRetry(body);
                logger.auditLogRetry = 'No MRR Audit Log found - Audit Log Retry Created';
            }
            wpeErrorLog({
                message: `Error calling MRR Log Audit: ${error.message} scriptId: ${scriptId} deploymentId: ${deploymentId}`,
                callStack: `${error.stack || ''}`,
                context: wpeErrorLogContext,
                request: JSON.stringify(postResponse),
                response: JSON.stringify(postResponse.body),
                level: 'exception',
                data: JSON.stringify(logger, null, 2)
            });
        }
        return postResponse;
    }

    /**
     * createAuditLogRetry
     * @param {string} request - JSON string of the request body
     * @returns {int} - Internal ID of the created record
     */
    function createAuditLogRetry(request) {
        let wpeErrorLogContext = 'wpe_restlet_utils-createAuditLogRetry';
        let logger = { entering: request };
        // Initialize the return value to a failure
        let result = null;
        let subscriptionId = null;
        try {
            // Validate Mandatory Parameters
            if (!isNullOrWhitespace(request)) {
                let mrrAuditLogFields = request;
                logger.mrrAuditLogFields = mrrAuditLogFields;
                subscriptionId = mrrAuditLogFields.subscriptionId;
                logger.subscriptionId = subscriptionId;
                if (!isNullOrWhitespace(subscriptionId)) {
                    // Do the thing
                    let auditLogRetry = record.create({
                        type: 'customrecord_wpe_audit_log_retry',
                        isDynamic: false
                    });
                    auditLogRetry.setValue({
                        fieldId: 'custrecord_wpe_alr_subscription_id',
                        value: subscriptionId
                    });
                    auditLogRetry.setValue({
                        fieldId: 'custrecord_wpe_alr_request',
                        value: JSON.stringify(request)
                    });
                    result = auditLogRetry.save();
                    logger.result = result;
                }
                wpeErrorLog({
                    message: 'Entering/Leaving ' + wpeErrorLogContext + ` subscriptionId: ${subscriptionId} - LOGGING`,
                    location: wpeErrorLogContext,
                    level: 'trace',
                    data: JSON.stringify(logger, null, 2)
                });
            }
        } catch (error) {
            wpeErrorLog({
                message: `${error.message} subscriptionId: ${subscriptionId} - LOGGING`,
                callStack: `${error.stack || ''}`,
                location: wpeErrorLogContext + '-Catch',
                level: 'exception',
                data: JSON.stringify(logger, null, 2)
            });
        }
        return result;
    }

    /**
     *
     * @param {int}     subscriptionId
       @param {int}     customerId
       @param {string}  fullName
       @param {int}     subscriptionPlanId
       @param {int}     subscriptionMrrOld
       @param {int}     subscriptionMrrNew
       @param {string}  frequency
       @param {int}     currencyId
       @param {string}  currencyText
       @param {int}     locationId
       @param {string}  appliedDiscountId
       @param {boolean} currencyIsUSD
       @param {int}     countryId
       @param {string}  region
       @param {boolean} project
       @param {string}  subscriptionPlanName
       @param {string}  subscriptionStatus
       @param {date}    transactionDate OPTIONAL
       @returns {int}  Creates an MRR Audit Log record and returns the Internal ID
     */
    function createMrrAuditLog(mrrAuditFields) {
        let wpeErrorLogContext = 'wpe_restlet_utils-createMrrAuditLog';
        let tranDate = mrrAuditFields.transactionDate ? mrrAuditFields.transactionDate : new Date();

        wpeErrorLog({
            message: 'Entering ' + wpeErrorLogContext,
            data: JSON.stringify(mrrAuditFields, null, 2),
            location: wpeErrorLogContext,
            level: 'trace'
        });

        let mrrAuditFieldsValue = JSON.parse(mrrAuditFields);
        try {
            let mrrAuditRec = record.create({
                type: 'customrecord_wpe_mrr_audit_log'
            });

            mrrAuditRec.setValue({
                fieldId: 'custrecord_wpe_transaction_date',
                value: tranDate
            });

            mrrAuditRec.setValue({
                fieldId: 'custrecord_wpe_mrr_subscription_id',
                value:
                    mrrAuditFieldsValue.subscriptionId !== '' && !isNullOrWhitespace(mrrAuditFieldsValue.subscriptionId)
                        ? mrrAuditFieldsValue.subscriptionId
                        : ''
            });
            mrrAuditRec.setValue({
                fieldId: 'custrecord_wpe_mrr_customer_id',
                value: mrrAuditFieldsValue.customerId > 0 ? mrrAuditFieldsValue.customerId : ''
            });
            mrrAuditRec.setValue({
                fieldId: 'custrecord_wpe_mrr_customer',
                value: mrrAuditFieldsValue.customerId > 0 ? mrrAuditFieldsValue.customerId : ''
            });
            mrrAuditRec.setValue({
                fieldId: 'custrecord_wpe_mrr_full_name',
                value: mrrAuditFieldsValue.fullName !== '' ? mrrAuditFieldsValue.fullName : ''
            });
            mrrAuditRec.setValue({
                fieldId: 'custrecord_wpe_mrr_subscription_plan',
                value:
                    mrrAuditFieldsValue.subscriptionPlanName !== '' &&
                    !isNullOrWhitespace(mrrAuditFieldsValue.subscriptionPlanName)
                        ? mrrAuditFieldsValue.subscriptionPlanName
                        : ''
            });
            mrrAuditRec.setValue({
                fieldId: 'custrecord_wpe_mrr_recurrence',
                value:
                    mrrAuditFieldsValue.frequency !== '' && !isNullOrWhitespace(mrrAuditFieldsValue.frequency)
                        ? mrrAuditFieldsValue.frequency
                        : ''
            });
            mrrAuditRec.setValue({
                fieldId: 'custrecord_wpe_mrr_original_local',
                value: mrrAuditFieldsValue.subscriptionMrrOld >= 0 ? mrrAuditFieldsValue.subscriptionMrrOld : ''
            });
            mrrAuditRec.setValue({
                fieldId: 'custrecord_wpe_mrr_changed_local',
                value: mrrAuditFieldsValue.subscriptionMrrNew >= 0 ? mrrAuditFieldsValue.subscriptionMrrNew : ''
            });
            mrrAuditRec.setValue({
                fieldId: 'custrecord_wpe_mrr_delta_local',
                value: mrrAuditFieldsValue.subscriptionMrrDelta !== 0 ? mrrAuditFieldsValue.subscriptionMrrDelta : ''
            });

            mrrAuditRec.setValue({
                fieldId: 'custrecord_wpe_mrr_original_usd',
                value: mrrAuditFieldsValue.subscriptionMrrOldUSD >= 0 ? mrrAuditFieldsValue.subscriptionMrrOldUSD : ''
            });
            mrrAuditRec.setValue({
                fieldId: 'custrecord_wpe_mrr_changed_usd',
                value: mrrAuditFieldsValue.subscriptionMrrNewUSD >= 0 ? mrrAuditFieldsValue.subscriptionMrrNewUSD : ''
            });
            mrrAuditRec.setValue({
                fieldId: 'custrecord_wpe_mrr_delta_usd',
                value:
                    mrrAuditFieldsValue.subscriptionMrrDeltaUSD !== 0 ? mrrAuditFieldsValue.subscriptionMrrDeltaUSD : ''
            });
            mrrAuditRec.setValue({
                fieldId: 'custrecord_wpe_mrr_currency',
                value:
                    mrrAuditFieldsValue.currencyText !== '' && !isNullOrWhitespace(mrrAuditFieldsValue.currencyText)
                        ? mrrAuditFieldsValue.currencyText
                        : ''
            });
            mrrAuditRec.setValue({
                fieldId: 'custrecord_wpe_mrr_region',
                value:
                    mrrAuditFieldsValue.region !== '' && !isNullOrWhitespace(mrrAuditFieldsValue.region)
                        ? mrrAuditFieldsValue.region
                        : ''
            });
            mrrAuditRec.setValue({
                fieldId: 'custrecord_wpe_mrr_coupon_id',
                value: mrrAuditFieldsValue.appliedDiscountId > 0 ? mrrAuditFieldsValue.appliedDiscountId : ''
            });
            mrrAuditRec.setValue({
                fieldId: 'custrecord_wpe_mrr_country',
                value:
                    mrrAuditFieldsValue.countryId !== '' && !isNullOrWhitespace(mrrAuditFieldsValue.countryId)
                        ? mrrAuditFieldsValue.countryId
                        : ''
            });
            mrrAuditRec.setValue({
                fieldId: 'custrecord_wpe_mrr_fx_rate',
                value: mrrAuditFieldsValue.exchangeRate > 0 ? mrrAuditFieldsValue.exchangeRate : ''
            });
            mrrAuditRec.setValue({
                fieldId: 'custrecord_wpe_mrr_movement_type',
                value: !isNullOrWhitespace(mrrAuditFieldsValue.movementReasonName)
                    ? mrrAuditFieldsValue.movementReasonName
                    : ''
            });
            mrrAuditRec.setValue({
                fieldId: 'custrecord_wpe_mrr_project',
                value: mrrAuditFieldsValue.project === true ? mrrAuditFieldsValue.project : false
            });
            mrrAuditRec.setValue({
                fieldId: 'custrecord_wpe_mrr_subscription_status',
                value: !isNullOrWhitespace(mrrAuditFieldsValue.subscriptionStatus)
                    ? mrrAuditFieldsValue.subscriptionStatus
                    : ''
            });
            mrrAuditRec.setValue({
                fieldId: 'custrecord_wpe_mrr_change_order_id',
                value:
                    getInt(mrrAuditFieldsValue.subscriptionChangeOrderId) > 0
                        ? mrrAuditFieldsValue.subscriptionChangeOrderId
                        : ''
            });
            let mrrAuditId = mrrAuditRec.save();
            wpeErrorLog({
                message: 'Leaving ' + wpeErrorLogContext + ' with MRR Audit ID: ' + mrrAuditId,
                data: JSON.stringify(mrrAuditFields, null, 2),
                location: wpeErrorLogContext,
                level: 'trace'
            });
            updateGrossMrr(mrrAuditFieldsValue.customerId, mrrAuditFieldsValue.subscriptionMrrNewUSD);
            return mrrAuditId;
        } catch (error) {
            wpeErrorLog({
                message: `Error creating MRR Audit Record: ${error.message}`,
                location: 'restlet_utils-createMRRAuditLog',
                level: 'error',
                executionContext: JSON.stringify(mrrAuditFieldsValue),
                callstack: JSON.stringify(error.stack),
                data: '',
                request: JSON.stringify(error),
                response: JSON.stringify(error.stack),
                logExecutionMessage: true
            });
            throw error;
        }
    }

    /**
     * Update the gross MRR if the value is different
     * @param {string|number} customerId - customers internal id
     * @param {string|number} grossMrr - amount to set the gross mrr.
     * Old Logic - if recurrance = 'Annually') if (subscriptionPlan.custitem_wpe_sub_server_type = 'Shared') grossMRR_calculated = (mrr * 12) / 10;
     *             if recurrance = 'Annually') if (subscriptionPlan.custitem_wpe_sub_server_type != 'Shared') grossMRR_calculated = (mrr * 0.92);
     *             REFERENCE Update MRR scheduled script
     * @returns {boolean} - true if the gross MRR was updated
     */
    function updateGrossMrr(customerId, grossMrr) {
        let updated = false;
        if (!isNullOrWhitespace(customerId)) {
            //Need to update this also to check for 0 in case of termination of subscription
            let queryResults = runQuery(`select custentity_gross_mrr from customer where id = ${customerId}`);
            if (queryResults && queryResults.length > 0) {
                let currentGrossMrr = getFloat(queryResults[0].custentity_gross_mrr);
                if (currentGrossMrr !== getFloat(grossMrr)) {
                    let customerUpdatedId = record.submitFields({
                        type: 'customer',
                        id: customerId,
                        values: {
                            custentity_gross_mrr: grossMrr,
                            custentity_new_mrr: grossMrr
                        }
                    });
                    if (getInt(customerUpdatedId) > 0) {
                        updated = true;
                    }
                }
            }
        }
        return updated;
    }

    /**
     * Returns the catalog type for the item internal id passed
     * @param {object} subscriptionRecord - netsuite subscription
     * @param {number} itemInternalId - items internal id
     * @returns {string} the items catalog type (Required or Add-On)
     */
    function getSubscriptionCatalogType(subscriptionRecord, itemInternalId) {
        // Initialize the return value to a failure
        let catalogType = null;

        // Validate Mandatory Parameters
        if (subscriptionRecord && !isNullOrWhitespace(itemInternalId)) {
            for (let i = 0; i < subscriptionRecord.getLineCount({ sublistId: 'priceinterval' }); i++) {
                if (
                    getInt(
                        subscriptionRecord.getSublistValue({ sublistId: 'priceinterval', fieldId: 'item', line: i })
                    ) === itemInternalId
                ) {
                    catalogType = parse(
                        subscriptionRecord.getSublistValue({
                            sublistId: 'priceinterval',
                            fieldId: 'catalogtype',
                            line: i
                        })
                    );

                    break;
                }
            }
        }

        return catalogType;
    }

    /**
     * Takes in a term (renewal term internal id) and returns the number of months in the passed term
     * @param {string|number} subscriptionTerm - subscription term internal id
     * @returns {null|int} returns the number of months in the term, null if not found
     */
    function getMonthlyTermDivisorFromInitialTerm(subscriptionTerm) {
        // Initialize the return value to a failure
        let monthlyTermDivisor = null;
        // Validate Mandatory Parameters

        if (getInt(subscriptionTerm) > 0) {
            // Do the thing
            let subscriptionTermFields = search.lookupFields({
                type: 'subscriptionterm',
                id: subscriptionTerm,
                columns: ['subscriptiontermunit', 'subscriptiontermduration']
            });

            if (
                subscriptionTermFields &&
                subscriptionTermFields.subscriptiontermunit &&
                Array.isArray(subscriptionTermFields.subscriptiontermunit) &&
                subscriptionTermFields.subscriptiontermunit.length > 0
            ) {
                // units [days, weeks, months, years]
                let subscriptionTermUnit = subscriptionTermFields.subscriptiontermunit[0].text;
                if (subscriptionTermUnit === 'Months') {
                    monthlyTermDivisor = getInt(subscriptionTermFields.subscriptiontermduration);
                } else if (subscriptionTermUnit === 'Years') {
                    monthlyTermDivisor = 12;
                }
            }
        }

        return monthlyTermDivisor;
    }

    /**
     *
     * @param {int|string} priceBookTerm - if priceBookTerm is int, it is the priceBookTerm internal id, otherwise the price book term name
     * @returns {int} the internal id for the subscription term
     */
    function convertPriceBookTermToSubscriptionTerm(priceBookTerm) {
        // Initialize the return value to a failure
        let result = null;
        // Validate Mandatory Parameters
        if (!isNullOrWhitespace(priceBookTerm)) {
            // Do the thing
            let sql = `select
                            subscriptionterm.id
                            from CUSTOMLIST_WPE_PRICE_BOOK_TERM_LIST
                            inner join subscriptionterm on LOWER(subscriptionterm.name) = LOWER(CUSTOMLIST_WPE_PRICE_BOOK_TERM_LIST.name)
                            where `;
            if (getInt(priceBookTerm) > 0) {
                sql += ` CUSTOMLIST_WPE_PRICE_BOOK_TERM_LIST.id = ${priceBookTerm}`;
            } else {
                sql += ` LOWER(CUSTOMLIST_WPE_PRICE_BOOK_TERM_LIST.name) = LOWER('${priceBookTerm}')`;
            }

            // Run the query
            let queryResultSet = query.runSuiteQL({ query: sql });
            let queryResultsObj = queryResultSet.asMappedResults();
            if (queryResultsObj && Array.isArray(queryResultsObj) && queryResultsObj.length === 1) {
                result = queryResultsObj[0].id;
            }
        }
        return result;
    }

    function addZeros(num, len) {
        let str = num.toString();
        while (str.length < len) {
            str = '0' + str;
        }
        return str;
    }

    function convertObjToCSV(arr) {
        if (arr.length === 0) {
            return '';
        }
        let csv = '';
        let columns = Object.keys(arr[0]);
        csv += '"' + columns.join('","') + '"\n';
        csv +=
            '"' +
            arr
                .map(function (row) {
                    return columns
                        .map(function (c) {
                            return (row[c] || '')
                                .toString()
                                .replace(/\n/g, '\\n')
                                .replace(/[\r\n]/g, '')
                                .replace(/"/g, '""');
                        })
                        .join('","');
                })
                .join('"\n"') +
            '"';
        return csv + '\n';
    }

    function makeAnchor(id, type, text) {
        if (!isNullOrWhitespace(type) && !isNullOrWhitespace(id) && !isNullOrWhitespace(text)) {
            let result = '<a href="' + makeLink(id, type) + '">' + text + '</a>';
            return result;
        }
        return null;
    }

    /**
     * Generates a GUID (Globally Unique Identifier).
     *
     * The format of the GUID is 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx' where each 'x' is replaced with a random hexadecimal digit
     * and 'y' is replaced with a random hexadecimal digit from 8 to b.
     *
     * @returns {string} A randomly generated GUID.
     */
    function createGUID() {
        return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
            let r = (Math.random() * 16) | 0,
                v = parse(c) === 'x' ? r : (r & 0x3) | 0x8;
            return v.toString(16);
        });
    }

    function makeLink(id, type) {
        if (!isNullOrWhitespace(type) && !isNullOrWhitespace(id)) {
            //url.resolveDomain({hostType: url.HostType.APPLICATION}) +
            return url.resolveRecord({
                isEditMode: false,
                recordId: id,
                recordType: type
            });
        }
        return null;
    }

    /**
     * strCompare
     * @param {string} string1          First string to compare
     * @param {string} string2          Second string to compare
     * @param {bool}   ignoreWhitespace If true, all leading and trailing whitespace is ignored.  ie. 'abc' = '  abc  '
     * @returns
     */
    function strCompare(string1, string2, ignoreWhitespace = false) {
        if (ignoreWhitespace) {
            return parse(string1).trim.toUpperCase() === parse(string2).trim.toUpperCase();
        } else {
            return parse(string1).toUpperCase() === parse(string2).toUpperCase();
        }
    }

    /**
     *  validateEntitlementMessage
     * @param {object} entitlementMessage - message to validate
     * @param  {int}                     .customer_id
     * @param  {int}                     .billingSystemId
     * @param  {int}                     .subscription_id
     * @param  {string}                  .meta_data
     * @param  {bool}                    .to_be_replaced  // must be true or false
     * @param  {int?}                    .replaced_by     // must me int or null
     * @param  {int?}                    .replaces        // must me int or null
     */
    function validateEntitlementMessage(entitlementMessage) {
        let wpeErrorLogContext = 'wpe_restlet_utils-validateEntitlementMessage';
        let errorMessages = [];
        try {
            if (entitlementMessage) {
                if (getInt(entitlementMessage.customer_id) <= 0) {
                    errorMessages.push(`customer_id is invalid.  Value is ${entitlementMessage.customer_id}`);
                }
                //if (entitlementMessage.billingSystemId === undefined || entitlementMessage.billingSystemId[0] !== 'C') {
                //    errorMessages.push(`billingSystemId is invalid.  Value is ${entitlementMessage.billingSystemId}`);
                //}
                if (getInt(entitlementMessage.subscription_id) <= 0) {
                    errorMessages.push(`subscription_id is invalid.  Value is ${entitlementMessage.subscription_id}`);
                }
                if (entitlementMessage.to_be_replaced === undefined || entitlementMessage.to_be_replaced === null) {
                    errorMessages.push(`to_be_replaced is missing.`);
                } else if (typeof entitlementMessage.to_be_replaced !== 'boolean') {
                    errorMessages.push(`to_be_replaced is not Boolean.`);
                }
                if (entitlementMessage.hasOwnProperty('replaced_by')) {
                    if (entitlementMessage.replaced_by !== null) {
                        if (getInt(entitlementMessage.replaced_by) <= 0) {
                            errorMessages.push(
                                `replaced_by is invalid.  Value is ${
                                    entitlementMessage.replaced_by
                                } (${typeof entitlementMessage.replaces})`
                            );
                        }
                    }
                }
                if (entitlementMessage.hasOwnProperty('replaces')) {
                    if (entitlementMessage.replaces !== null) {
                        if (getInt(entitlementMessage.replaces) <= 0) {
                            errorMessages.push(
                                `replaces is invalid.  Value is ${
                                    entitlementMessage.replaces
                                } (${typeof entitlementMessage.replaces})`
                            );
                        }
                    }
                }
                if (isNullOrWhitespace(entitlementMessage.subscriptionExternalId)) {
                    errorMessages.push(`subscriptionExternalId is missing.`);
                } else if (
                    entitlementMessage.subscriptionExternalId[0] !== 'S' ||
                    getInt(entitlementMessage.subscriptionExternalId.substr(1)) <= 0
                ) {
                    errorMessages.push(`subscriptionExternalId is in the wrong format.`);
                }
            }
        } catch (error) {
            let esmConfig = new EsmConfig();
            let blakesId = esmConfig.employeeIds.BLAKE;
            wpeErrorLog({
                message: ` ${error.message}`,
                callStack: `${error.stack || ''}`,
                location: wpeErrorLogContext + '-Catch',
                level: 'exception',
                emailList: 'blake.versiga@wpengine.com, jason.claxton@wpengine.com, david.papismedov@wpengine.com',
                sendNotification: true,
                emailAuthorId: blakesId
            });
        }
        return errorMessages;
    }

    /**
     *
     * @param {string} csvData - string with lines separated by line breaks.  The first line must be a header with fieldnames with no spaces
     * @returns JSON Array of objects
     */
    function CSVToJSON(csvData) {
        let data = CSVToArray(csvData);
        let objData = [];
        for (let i = 1; i < data.length; i++) {
            objData[i - 1] = {};
            for (let k = 0; k < data[0].length && k < data[i].length; k++) {
                let key = data[0][k];
                objData[i - 1][key] = data[i][k];
            }
        }
        let jsonData = JSON.stringify(objData);
        jsonData = jsonData.replace(/},/g, '},\r\n');
        return jsonData;
    }

    /**
     *
     * @param {string} csvData - string with lines separated by line breaks.  The first line must be a header with fieldnames with no spaces
     * @param {string} delimiter - string that delimits fields in the data line of the csv file.
     * @returns - array of fields
     */
    function CSVToArray(csvData, delimiter) {
        let defaultDelimiter = delimiter || ',';
        let pattern = new RegExp(
            '(\\' +
                defaultDelimiter +
                '|\\r?\\n|\\r|^)' +
                '(?:"([^"]*(?:""[^"]*)*)"|' +
                '([^"\\' +
                defaultDelimiter +
                '\\r\\n]*))',
            'gi'
        );
        let data = [[]];
        let matches = null;
        while ((matches = pattern.exec(csvData))) {
            let matchedDelimiter = matches[1];
            if (matchedDelimiter.length && matchedDelimiter !== defaultDelimiter) {
                data.push([]);
            }
            if (matches[2]) {
                matchedDelimiter = matches[2].replace(new RegExp('""', 'g'), '"');
            } else {
                matchedDelimiter = matches[3];
            }
            data[data.length - 1].push(matchedDelimiter.trim());
        }
        return data;
    }

    /**
     * htmlEncodeString
     * @param {string} string          string to encode
     * @returns
     */
    function htmlEncodeString(string) {
        if (typeof string === 'string') {
            return string
                .replace(/&/g, '&amp;')
                .replace(/</g, '&lt;')
                .replace(/>/g, '&gt;')
                .replace(/'/g, '&#39;')
                .replace(/"/g, '&#34;')
                .replace(/\//, '&#x2F;');
        } else {
            return string;
        }
    }

    /**
     *
     * @param {string} postUrl - url to post
     * @param {string} postPayload - message to send
     * @returns
     */
    function postToSlackChannel(postUrl, postPayload) {
        let header = [];
        header['Content-Type'] = 'application/json';
        //header['Accept'] = 'application/json';
        let payload = `{"text": "${postPayload}"}`;
        let response = https.post({
            header: header,
            url: postUrl,
            body: payload
        });
        let wpeErrorLogRecord = record.create({
            type: 'customrecord_wpe_error_log',
            isDynamic: false
        });
        wpeErrorLogRecord.setValue('custrecord_wpe_error_log_message', `post to Slack returned: ${response.body}`);
        wpeErrorLogRecord.setValue('custrecord_wpe_error_log_level', 'debug');
        wpeErrorLogRecord.setValue('custrecord_wpe_error_log_location', 'wpe_restlet_utils-sendSlackMessage-post');
        wpeErrorLogRecord.setValue('custrecord_wpe_error_log_response', response || '');
        wpeErrorLogRecord.setValue('custrecord_wpe_error_log_request', payload || '');
        wpeErrorLogRecord.setValue('custrecord_wpe_error_log_request', payload || '');
        let wpeErrorLogMessageId = wpeErrorLogRecord.save();
        log.debug({ title: 'wpeErrorLogMessageId', details: wpeErrorLogMessageId });

        return response;
    }

    /**
     *
     * @param {string} slackMessage
     * @param {string | array} channels - channels to which the message will be sent
     *                                    {netsuite_devs, netsuite-admins}
     */
    function sendSlackMessage(channels, slackMessage, slackApp = 'NetsuiteErrorNotifier') {
        let response = null;

        try {
            if (!isNullOrWhitespace(slackMessage) && !isNullOrWhitespace(channels)) {
                let slackChannels = '';
                if (!Array.isArray(channels)) {
                    slackChannels = channels.split(',');
                } else {
                    slackChannels = channels;
                }
                if (slackChannels && slackChannels.length > 0) {
                    let config = new EsmConfig();
                    let isNetsuiteDevsEnabled = parseBool(config.SLACK_MESSAGE.ENABLE_NSDEV);
                    let isNetsuiteAdiminsEnabled = parseBool(config.SLACK_MESSAGE.ENABLE_NETSUITE_ADMINS);
                    let isNetsuiteErrorsEnabled = parseBool(config.SLACK_MESSAGE.ENABLE_NETSUITE_ERRORS);
                    let isUBSMigrationsErrorsEnabled = parseBool(config.SLACK_MESSAGE.ENABLE_MIGRATION_ERROR);
                    let host = config.getHost();

                    if (!isNullOrWhitespace(host)) {
                        host = host.indexOf('.') > -1 ? host.substr(0, host.indexOf('.')) : host;
                    }
                    let slackAppMap = resolveSlackChannelURLs(slackApp);

                    for (let i = 0; i < slackChannels.length; i++) {
                        if (
                            (slackChannels[i] === 'netsuite_devs' && isNetsuiteDevsEnabled) ||
                            (slackChannels[i] === 'netsuite-admins' && isNetsuiteAdiminsEnabled) ||
                            (slackChannels[i] === 'netsuite-errors' && isNetsuiteErrorsEnabled) ||
                            (slackChannels[i] === 'ubs-migration-errors' && isUBSMigrationsErrorsEnabled)
                        ) {
                            let currentChannel = slackChannels[i];
                            let currentChannelURL = slackAppMap.get(currentChannel);

                            if (!isNullOrWhitespace(currentChannelURL)) {
                                response = postToSlackChannel(currentChannelURL, `(${host}) ${slackMessage}`);
                            }
                        }
                    }
                }
            }
        } catch (error) {
            wpeErrorLog({
                message: `error while posting to slack: ${error.message}`,
                location: 'wpe_error_log-sendSlackMessage-catch',
                level: 'error',
                logExecutionMessage: true
            });
        }
        return response;
    }

    /**
     * Returns a Map of {slackChannel, ChannelURL} for the supplied slackApp
     * @param {string} slackApp - Application name defined in Slack
     * @returns {Map}
     */
    function resolveSlackChannelURLs(slackApp) {
        let slackAppMap = new Map();
        if (!isNullOrWhitespace(slackApp)) {
            let sql = `SELECT
                            CUSTOMRECORD_WPE_SLACK_INTEGRATION.custrecord_wpe_slack_integration_key,
                            CUSTOMRECORD_WPE_SLACK_INTEGRATION.custrecord_wpe_slack_integration_url
                        FROM
                            CUSTOMRECORD_WPE_SLACK_INTEGRATION
                        where  custrecord_wpe_slack_integration_app_nam = '${slackApp}' and custrecord_wpe_slack_integration_enabled = 'T'`;
            // Run the query
            let queryResultSet = query.runSuiteQL({ query: sql });
            let queryResultsObj = queryResultSet.asMappedResults();

            if (queryResultsObj && Array.isArray(queryResultsObj) && queryResultsObj.length > 0) {
                for (let i = 0; i < queryResultsObj.length; i++) {
                    slackAppMap.set(
                        queryResultsObj[i].custrecord_wpe_slack_integration_key,
                        queryResultsObj[i].custrecord_wpe_slack_integration_url
                    );
                }
            }
        }
        return slackAppMap;
    }

    /**
     * Function which covert local currency to USD with particular date
     * @param {Date} date subscription change order effective date
     * @param {integer} currencyId currnce internal id
     * @returns @param {number} rate currency exchange rate for particular date
     */
    function getExchangeRate(date, currencyId) {
        let wpeErrorLogContext = 'wpe_restlet_utils-getExchangeRate';
        let rate = 1;
        wpeErrorLog({
            message: `typeof date: ${typeof date}  date is ${date}`,
            location: wpeErrorLogContext
        });

        try {
            rate = currency.exchangeRate({
                source: currencyId,
                target: 'USD',
                date: date ? date : new Date()
            });
        } catch (error) {
            wpeErrorLog({
                message: ` ${error.message}`,
                callStack: `${error.stack || ''}`,
                location: wpeErrorLogContext + '-Catch',
                level: 'exception'
            });
        }
        wpeErrorLog({
            message: `Exchange Rate from ${currencyId} to USD = ${rate}`,
            location: wpeErrorLogContext,
            level: 'audit'
        });
        return rate;
    }

    /**
     *
     * @param {string} subscriptionId
     * @returns {string} Applied Discount Id if there is on associated with the Subcsription Id
     * @returns  {int}  Returns 0 if there is no Applied Discount found
     *
     */
    function getAppliedDiscountId(subscriptionId) {
        let appliedDiscountId = '';
        let appliedDiscountSearchResults = search
            .create({
                type: 'customrecord_wpe_applied_discounts',
                filters: [['custrecord_wpe_subscription', 'anyof', subscriptionId]],
                columns: []
            })
            .run()
            .getRange({
                start: 0,
                end: 1
            });
        let appliedDiscountSearchResultCount = appliedDiscountSearchResults.length;
        if (appliedDiscountSearchResultCount > 0) {
            appliedDiscountId = appliedDiscountSearchResults[0].id;
            return getInt(appliedDiscountId);
        } else {
            return 0;
        }
    }
    /**
     *
     * @param {int} subscriptionId
     * @returns {string} Movement Name   If there is a Subscription Change Order associated with the Subcsription Id
     * @returns {null} Returns null    If there is no Applied Discount found
     *
     */
    function getMovementReasonName(subscriptionId) {
        let movementReasonName = '';
        let changeOrderSearchResults = search
            .create({
                type: 'subscriptionchangeorder',
                filters: [['subscription', 'anyof', subscriptionId]],
                columns: [
                    search.createColumn({
                        name: 'datecreated',
                        sort: search.Sort.DESC,
                        label: 'Date Created'
                    }),
                    search.createColumn({ name: 'custrecord_wpe_change_reason' })
                ]
            })
            .run()
            .getRange({
                start: 0,
                end: 1
            });
        let changeOrderSearchResultsCount = changeOrderSearchResults.length;
        if (changeOrderSearchResultsCount > 0) {
            movementReasonName = changeOrderSearchResults[0].getText({ name: 'custrecord_wpe_change_reason' });
            if (!isNullOrWhitespace(movementReasonName)) {
                return movementReasonName;
            }
        } else {
            return null;
        }
    }
    /**
     * @param {int}} customerId
     * @returns {string} Returns the Entity ID and the company name in one string
     */

    function getCompanyName(customerId) {
        let customerLookupFields = search.lookupFields({
            type: 'customer',
            id: customerId,
            columns: ['entityid', 'companyname']
        });
        return customerLookupFields.entityid + ' ' + customerLookupFields.companyname;
    }
    /**
     * @param {int} subscriptionId
     * @returns {string} Returns the Subscription Plan Name
     */
    function getSubscriptionPlanName(subscriptionId) {
        let subscriptionLookup = search.lookupFields({
            type: 'subscriptionplan',
            id: subscriptionId,
            columns: ['itemid']
        });
        return subscriptionLookup.itemid;
    }

    /**
     * Return true if ARM is active and false otherwise
     * @returns {boolean} Returns true if there are revenue plan records
     */
    function armActive() {
        try {
            let queryResult = query
                .runSuiteQL({
                    query: 'SELECT MAX(revRecEndDate) from RevenuePlan'
                })
                .asMappedResults();
            return !isNullOrWhitespace(queryResult[0].expr1);
        } catch (error) {
            return false;
        }
    }

    /**
     * Formats the month, date and year of a string date and returns a formatted string.
     * @param {string} dateStr date string
     * @returns {string} A formatted string representing the month, date, and year (MMM_DD_YYYY)
     */
    function formatMonthDate(dateStr) {
        let recordDateCreatedDivition = dateStr.split(' ');
        let dateArr = new Date(recordDateCreatedDivition[0]).toDateString().split(' ');
        let [, month, date, year] = dateArr;
        return `${month} ${date}, ${year}`;
    }

    /**
     * Formats the amount with comma delimiter and adds the currency symbol at the beginning
     * @param {string} symbol Currency symbol to be added in the beginning of the amount
     * @param {Number} value Amount that would be formatted with comma delimiter
     * @returns {string} returns the formatted string amount with currency symbol and comma delimiter
     */
    function formatCurrencyAmount(symbol, value) {
        try {
            let formattedValue = format.format({
                value: getCleanFloat(value),
                type: format.Type.CURRENCY,
                symbol: ',',
                decimals: 2,
                useGrouping: true
            });

            return symbol + formattedValue;
        } catch (error) {
            wpeErrorLog({
                message: `Error formatting currency amount: ${error.message}`,
                location: 'restlet_utils-formatCurrencyAmount',
                level: 'error',
                executionContext: JSON.stringify({ symbol, value }),
                callstack: JSON.stringify(error.stack)
            });
        }
    }

    /** BV
     * Looking through the non-taxable items for the related country
     * @param {string} country country code of the particular customer
     * @param {string|number} stateId - internal id of the state/province
     * @returns {string} returns the internal id of non taxable item for the particular country
     */

    function findNonTaxableCode(country, stateId, type = 'salestaxitem') {
        let taxItemId = null;
        const filters = [
            ['country', 'anyof', country],
            'AND',
            ['name', 'contains', 'UNDEF'],
            'AND',
            ['isinactive', 'is', 'F']
        ];

        if (!isNullOrWhitespace(stateId)) {
            filters.push('AND');
            filters.push(['state', 'anyof', stateId]);
        }
        const salestaxitemSearchObj = search.create({
            type: type,
            filters: filters,
            columns: [search.createColumn({ name: 'internalid', sort: search.Sort.DESC, label: 'Internal ID' })]
        });
        salestaxitemSearchObj.run().each(function (result) {
            taxItemId = result.getValue({ name: 'internalid' });
            return true;
        });
        return taxItemId;
    }

    /**
     * Returns the internal id of the state/province
     * @param {string} country - country abbreviation
     * @param {string} state - state abbreviation
     * @returns
     */
    function stateAbbreviationToInternalId(country, state) {
        let internalId = 0;
        if (!isNullOrWhitespace(country) && !isNullOrWhitespace(state)) {
            let stateSearchObj = search.create({
                type: 'state',
                filters: [['shortname', 'is', state], 'AND', ['country', 'anyof', country]],
                columns: [
                    search.createColumn({
                        name: 'id',
                        sort: search.Sort.ASC
                    }),
                    'fullname',
                    'shortname',
                    'country',
                    'inactive'
                ]
            });
            stateSearchObj.run().each(function (result) {
                internalId = result.id;
                return false;
            });
        }
        return internalId;
    }

    /**
     * Looks up the customers vat reg number.  If not found returns null
     * @param {string|number} customerId - customer internal id
     * @returns {string|null} returns the customers vat reg number.  If not found returns null
     */
    function getTaxRegNumber(customerId) {
        let taxRegNumber = null;
        if (customerId && getInt(customerId) > 0) {
            try {
                if (!isNullOrWhitespace(customerId)) {
                    let customerFields = search.lookupFields({
                        type: 'customer',
                        id: customerId,
                        columns: 'vatregnumber'
                    });
                    if (customerFields && customerFields.vatregnumber) {
                        taxRegNumber = customerFields.vatregnumber;
                    }
                }
            } catch {
                /**/
            }
        }
        return taxRegNumber;
    }

    /**
     * This function will return true if the customer is UBS backed, false otherwise
     * @param {string|number} customerInternalId - customer internal id
     * @returns {bool} if this is a UBS Customer returns true, false otherwise
     */
    function isUbsCustomer(customerInternalId) {
        // Initialize the return value to a failure
        let ubsCustomer = false;
        // Validate Mandatory Parameters
        if (!isNullOrWhitespace(customerInternalId)) {
            // Do the thing
            try {
                let queryResult = query
                    .runSuiteQL({
                        query: `select count(*) as count from billingAccount where customer = ${customerInternalId} and inactive = 'F'`
                    })
                    .asMappedResults();
                ubsCustomer = getInt(queryResult[0].count) > 0;
            } catch (error) {
                ubsCustomer = false;
            }
        }
        return ubsCustomer;
    }

    /**
     * validateDate
     * returns Boolean if string passed in is a valid date
     * @param {string} dateString
     * @returns {boolean}
     */
    function validateDate(dateString) {
        let returnValue = false;
        if (typeof dateString === 'string') {
            returnValue = true;
            let dateformat = /^(0?[1-9]|1[0-2])[/](0?[1-9]|[1-2][0-9]|3[01])[=/]\d{4}$/;
            let datepart = [];
            // Match the date format through regular expression
            if (dateString.match(dateformat)) {
                let operator = dateString.split('/');

                // Extract the string into month, date and year
                if (operator.length > 1) {
                    datepart = dateString.split('/');
                }
                let month = parseInt(datepart[0]);
                let day = parseInt(datepart[1]);
                let year = parseInt(datepart[2]);

                // Create list of days of a month
                let ListofDays = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
                if (month === 1 || month > 2) {
                    if (day > ListofDays[month - 1]) {
                        ///This check is for Confirming that the date is not out of its range
                        return false;
                    }
                } else if (month === 2) {
                    let leapYear = false;
                    if ((!(year % 4) && year % 100) || !(year % 400)) {
                        leapYear = true;
                    }

                    if (leapYear === false && day >= 29) {
                        return false;
                    } else if (leapYear === true && day > 29) {
                        //console.log('Invalid date format!');
                        returnValue = false;
                    }
                }
            } else {
                //console.log("Invalid date format!");
                returnValue = false;
            }
        }
        return returnValue;
    }

    /**
     * Returns true if passed a Date object, false otherwise
     * @param {object} obj - a date object to test
     * @returns {bool} - true if the object is a Date false otherwise
     */
    function isDate(obj) {
        return typeof obj === 'object' && obj instanceof Date;
    }

    /**
     * getDeploymentIdToCopy
     * We are unble to copy deployments using the custom string deployment id
     * this method takes in that string and returns the correct deployment internal id
     * @param {string} deploymentStringIdToCopy
     * @returns {int} deployment internal id or 0 if not found
     */
    function getDeploymentIdToCopy(deploymentStringIdToCopy) {
        let deploymentToCopy = 0;
        if (!isNullOrWhitespace(deploymentStringIdToCopy)) {
            let sql = `select primarykey, title from mapReduceScriptDeployment
                    where scriptid = '${deploymentStringIdToCopy.toLowerCase()}'
                    and isdeployed = 'T'`;
            let queryResultSet = runQuery(sql);
            if (queryResultSet.length > 0) {
                deploymentToCopy = getInt(queryResultSet[0].primarykey);
            }
            // search
            //     .create({
            //         type: 'scriptdeployment',
            //         filters: [['scriptid', 'is', deploymentStringIDToCopy]],
            //         columns: ['internalid']
            //     })
            //     .run()
            //     .each(function (result) {
            //         deploymentToCopy = result.getValue('internalid');
            //         return true;
            //     });
        }
        return deploymentToCopy;
    }

    /**
     * looks up the currency id given the currency ISO Code using ESMConfig DEFAULT_CURRENCY_LIST
     * @param {string} currencyCode - currency ISO Code
     * @returns {int} currency internal id
     */
    function getCurrencyIdByCurrencyCode(currencyCode) {
        // Initialize the return value to a failure
        let result = 0;
        // Validate Mandatory Parameters
        if (!isNullOrWhitespace(currencyCode)) {
            // Do the thing
            let currencyMap = new EsmConfig().defaults.DEFAULT_CURRENCY_LIST;
            if (currencyMap) {
                let internalId = currencyMap.get(currencyCode);
                if (internalId) {
                    result = getInt(internalId.INTERNAL_ID);
                }
            }
        }
        return result;
    }

    /**
     * Returns the customers terms
     * @param {int} customerId - internal id of the customer
     * @returns {object}  Returns the customers terms as object {text: "On Receipt", value: 4}
     */
    function getCustomerTerms(customerId) {
        // Initialize the return value to a failure
        let result = null;
        // Validate Mandatory Parameters
        if (getInt(customerId) > 0) {
            // Do the thing
            let customerFields = search.lookupFields({
                type: 'customer',
                id: customerId,
                columns: 'terms'
            });
            if (customerFields && customerFields.terms && Array.isArray(customerFields.terms)) {
                result = customerFields.terms;
            }
        }
        return result;
    }

    /**
     * looks up the currency ISO Code given the currency internal id using ESMConfig DEFAULT_CURRENCY_LIST
     * @param {int|string} currencyInternalId - currency internal id
     * @returns {string} currency ISO Code.  '' if not found
     */
    function getCurrencyCodeById(currencyInternalId) {
        // Initialize the return value to a failure
        let result = '';
        // Validate Mandatory Parameters
        if (getInt(currencyInternalId) > 0) {
            // Do the thing
            let currencyMap = new EsmConfig().defaults.DEFAULT_CURRENCY_LIST;
            if (currencyMap) {
                let currencyCode = currencyMap.get(currencyInternalId.toString());
                if (currencyCode) {
                    result = currencyCode.ISO_CODE;
                }
            }
        }
        return result;
    }

    /**
     * Returns true if the customers terms starts with 'NET'
     * @param {int} customerId - internal id of the customer
     * @returns {bool} true if the terms starts with 'NET'
     */
    function isTermsCustomer(customerId) {
        // Initialize the return value to a failure
        let result = false;
        // Validate Mandatory Parameters
        if (getInt(customerId) > 0) {
            // Do the thing
            let customerTerms = getCustomerTerms(customerId);
            if (customerTerms && Array.isArray(customerTerms) && customerTerms.length > 0) {
                let config = new EsmConfig();
                if (
                    customerTerms[0].value !== config.defaults.DEFAULT_CUSTOMER_TERM_ON_RECEIPT &&
                    customerTerms[0].value !== config.defaults.DEFAULT_CUSTOMER_TERM_ON_RECEIPT_3DS
                ) {
                    result = true;
                }
            }
        }
        return result;
    }

    /**
     * Runs the supplied sql query
     * @param {string} sql - query to execute
     * @returns {queryResult} or null
     */
    function runQuery(sql) {
        // Initialize the return value to a failure
        let result = [];
        // Validate Mandatory Parameters
        if (!isNullOrWhitespace(sql)) {
            // Do the thing
            result = query.runSuiteQL({ query: sql.replace(/\n/g, ' ').replace(/\t/g, ' ') }).asMappedResults();
            if (result.length === 5000) {
                wpeErrorLog({
                    message: `runQuery has more than: ${result.length} records`,
                    location: 'wpe_restlet_utils-runQuery',
                    level: 'error',
                    slackChannels: 'netsuite_devs'
                });

                result = runQueryPaged(sql);
            }
        }
        return result;
    }

    /**
     * Executes a paged SQL query and returns the results as an array.
     *
     * @param {string} sql - The SQL query to be executed. Must not be null or whitespace.
     * @returns {Array<Object>} An array of objects representing the query results.
     */
    function runQueryPaged(sql) {
        let result = [];
        let pageResults = [];

        // Validate Mandatory Parameters
        if (!isNullOrWhitespace(sql)) {
            let pagedData = query.runSuiteQLPaged({
                query: sql.replace(/\n/g, ' ').replace(/\t/g, ' '),
                pageSize: 1000 // Set the page size (max 1000 per page)
            });

            let pageIterator = pagedData.iterator();

            pageIterator.each(function (page) {
                pageResults = page.value.data.asMappedResults();
                result = result.concat(pageResults);
                return true;
            });
        }

        return result;
    }

    /**
     * Function to validate if the sting is JSON object
     * @param {string} string string to be checked
     * @returns {boolean} true or false
     */
    function isJSONString(string) {
        let result = false;
        if (!isNullOrWhitespace(string)) {
            try {
                JSON.parse(string);
                result = true;
            } catch (e) {
                //
            }
        }
        return result;
    }

    /**
     * Get Current Date String Month/Day/Year
     * OPTIONAL @param {boolean} leadingZero Pass true to return leading Zeros
     * @returns
     */
    function getCurrentDateStringMonthDayYear(leadingZero) {
        const today = new Date();
        let tempDate = 0;
        let tempMonth = 0;

        if (leadingZero && leadingZero === true) {
            tempDate = ('0' + today.getDate()).slice(-2);
            tempMonth = ('0' + (today.getMonth() + 1)).slice(-2);
        } else {
            tempDate = today.getDate();
            tempMonth = today.getMonth() + 1;
        }

        const date = tempDate;
        const month = tempMonth;
        const year = today.getFullYear();
        return `${month}/${date}/${year}`;
    }

    /**
     * This works like typeOf BUT returns the objects type name.  Not just "object"
     * @param {any} obj - object to test for type
     * @returns {string} - objects type name in lower case
     */
    function getType(obj) {
        let result = '';
        if (typeof obj === 'undefined') {
            result = 'undefined';
        } else if (obj === null) {
            result = 'null';
        } else if (obj.toString() === 'NaN') {
            result = 'NaN';
        } else {
            result = obj.constructor.name;
        }
        return result.toLowerCase();
    }

    /**
     * Searches an object to find a property
     * @param {object} obj - the object to search
     * @param {string} name - name of the property to find
     * @returns {bool} true if the property is found, false otherwise
     */
    function hasProperty(obj, name) {
        // Initialize the return value to a failure
        let result = false;
        // Validate Mandatory Parameters
        if (obj && isObject(obj) && !isNullOrWhitespace(name)) {
            // Do the thing
            result = Object.keys(obj).indexOf(name) >= 0;
        }
        return result;
    }
    /**
     * Function which is re-parsing the invalid JSON format
     * @param {string} string
     * @return {Object} JSON object
     */
    function JSONparser(string) {
        let result = {};

        //remove curly braces
        let keyValuePairs = string.slice(1, -1).split(',');

        keyValuePairs.forEach(function (pair) {
            // let [key, value] = pair.split('=').map((str) => str.trim());
            let keyValueArray = pair.split('=');
            let key = keyValueArray[0].trim();
            let value = keyValueArray[1].trim();
            result[key] = value;
        });

        return result;
    }

    /**
     * Capitalizes the first letter of a string
     * @param {string} string to set the first letter to uppercase
     * @returns {string}
     */
    function capitalizeFirstLetter(word) {
        let result = '';
        if (word && typeof word === 'string') {
            result = word[0].toUpperCase() + word.slice(1).toLowerCase();
        }
        return result;
    }

    /* ATE SECTION STARTS HERE */

    /**
     * Sends the payload to the supplied url
     * @param {string} ateURL - URL to postC
     * @param {object} payload - payload to send to the URL
     * @param {string} authToken - Auth Token for the post header
     * @returns {object} https response
     */
    function sendAgencyIdToATE(ateURL, postPayload, authToken) {
        // Initialize the return value to a failure
        let response = null;
        // Validate Mandatory Parameters
        if (!isNullOrWhitespace(ateURL)) {
            // Do the thing
            let header = [];
            header['Content-Type'] = 'application/json';
            header['Auth-Token'] = authToken;

            try {
                response = https.post({
                    headers: header,
                    url: ateURL,
                    body: JSON.stringify(postPayload)
                });
            } catch (error) {
                wpeErrorLog({
                    message: ` ${error.message}`,
                    callStack: `${error.stack || ''}`,
                    location: 'wpe_restlet_utils-sendAgencyIdToATE' + '-Catch',
                    level: 'exception'
                });
            }
        }
        return response;
    }

    /* ATE SECTION FINISHED HERE */

    /**
     * Transforms a date to a string in the format YYYY-MM-DD
     * @param {Date} date - date to transform
     * @returns {string} in the format YYYY-MM-DD or null
     */
    function formatDateYMD(date) {
        // Initialize the return value to a failure
        let result = null;
        // Validate Mandatory Parameters
        if (date instanceof Date) {
            // Do the thing
            let month = '' + (date.getMonth() + 1);
            let day = '' + date.getDate();
            let year = date.getFullYear();

            if (month.length < 2) {
                month = '0' + month;
            }
            if (day.length < 2) {
                day = '0' + day;
            }

            result = [year, month, day].join('-');
        }
        return result;
    }

    /**
     * getItemTypeFromSubscription
     * Retrieve the correct item type from subscription
     * @param {integer|string} itemId item internal id
     * @param {integer|string} subscriptionId subscription internal id
     * @returns
     */
    function getItemTypeFromSubscription(itemId, subscriptionId) {
        let itemType = '';

        let sql = `SELECT subscriptionLine.catalogtype
                        FROM subscription
                        INNER JOIN subscriptionLine ON subscription.id = subscriptionLine.subscription
                        JOIN item ON subscriptionLine.item = item.id
                        WHERE subscriptionLine.item = ${itemId} AND subscription.id = ${subscriptionId};`;

        let queryResultsObj = runQuery(sql);

        if (queryResultsObj) {
            if (queryResultsObj.length > 0) {
                itemType = queryResultsObj[0].catalogtype;
            }
        }

        return itemType;
    }

    /**
     *
     * @param {string} strNumber - string
     * @param {*} currencyDelimiter
     * @returns
     */
    function cleanNumber(strNumber, currencyDelimiter = ',') {
        // Initialize the return value to a failure
        let result = parse(strNumber);
        // Validate Mandatory Parameters
        // Do the thing
        result = replaceGlobally(result, currencyDelimiter, '');
        return result;
    }

    /**
     * Replaces searchTxt with replaceTxt in the original string
     * @param {string} original - string that will have the searchTxt replaced with replaceTxt
     * @param {string} searchTxt - text to search for
     * @param {string} replaceTxt - text to replace searchTxt with
     * @returns - original string with searchTxt replaced with replaceTxt
     */
    function replaceGlobally(original, searchTxt, replaceTxt) {
        const regex = new RegExp(searchTxt, 'g');
        return original.replace(regex, replaceTxt);
    }

    /**
     * Returns the environment of the current NetSuite instance.
     * @returns {string} The environment name in lowercase.
     */
    function getCurrentEnvironment() {
        let environment;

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

        return environment;
    }

    /**
     * calculateDiscountAmount
     * takes in an amount and a discount rate and calculates the discount amount to be applied to the line
     * @param {float} amount
     * @param {float} rate
     * @returns {float}
     */
    function calculateDiscountAmount(amount, rate) {
        let discountAmount = 0;
        if (amount > 0 && rate) {
            // parameters validated
            if (rate.indexOf('%') !== -1) {
                discountAmount = getFloat(parseFloat((parseFloat(amount) * parseFloat(rate)) / 100).toFixed(2));
            } else {
                discountAmount = getFloat(rate);
            }
        }
        return discountAmount;
    }

    /**
     * Transforms a date to a string in the format D/M/YYYY
     * @param {Date} date - date to transform
     * @returns {string} in the format D/M/YYYY or null
     */
    function formatDateDMY(date) {
        // Initialize the return value to a failure
        let result = null;
        // Validate Mandatory Parameters
        if (date instanceof Date) {
            // Do the thing
            let month = '' + (date.getMonth() + 1);
            let day = '' + date.getDate();
            let year = '' + date.getFullYear();

            result = [day, month, year].join('/');
        }
        return result;
    }

    /**
     * Returns the wpe static conversion rate for the given currency id. null if the currency does not exist.
     * @param {int} currencyId - currency internal id for which to get the conversion rate
     * @returns {float|null} - conversion rate or null if not found
     */
    function getStaticConversionRateByCurrencyId(currencyId) {
        // Initialize the return value to a failure
        let result = null;
        // Validate Mandatory Parameters
        if (getInt(currencyId) > 0) {
            // Do the thing
            if (currencyId === 1) {
                // USA
                result = 1;
            } else {
                let queryResults = runQuery(`Select symbol , custrecord_wpe_static_conversion_rate from currency
                                inner join CUSTOMRECORD_WPE_STATIC_CURRENCY_CONVERS on currency.symbol = CUSTOMRECORD_WPE_STATIC_CURRENCY_CONVERS.name
                                where currency.id = ${currencyId}`);
                if (queryResults && Array.isArray(queryResults) && queryResults.length > 0) {
                    result = getFloat(queryResults[0].custrecord_wpe_static_conversion_rate);
                }
            }
        }
        return result;
    }

    /**
     * builds the marketing blob product array for the subscription record
     * @param {object} newRecord - netsuite subscription record
     * @param {number} hostingItemId - internal id of the hosting item
     * @returns [object] - array of objects with the marketing blob product details
     */
    function buildMarketingBlobProductArray(newRecord, hostingItemId) {
        let wpeErrorLogContext = 'wpe_restlet_utils-buildMarketingBlobProductArray';
        // Initialize the return value to a failure
        let result = [];
        // Validate Mandatory Parameters
        if (newRecord) {
            // Do the thing
            let itemObject = {};
            let lineItemId = 0;
            let itemId = 0;
            let lineCount = newRecord.getLineCount({ sublistId: 'priceinterval' });
            let commaItemIds = '';
            let subscriptionPlanNameId = getInt(newRecord.getValue('subscriptionplan'));
            let itemMap = new Map();
            let itemResults = [];
            for (let i = 0; i < lineCount; i++) {
                if (commaItemIds.length > 0) {
                    commaItemIds += ',';
                }
                commaItemIds += parse(newRecord.getSublistValue('priceinterval', 'item', i));
            }
            if (commaItemIds.length > 0) {
                // also get the item display name of the subscription plan
                commaItemIds += ',' + subscriptionPlanNameId;
                itemResults = runQuery(`SELECT id, displayname FROM item WHERE id IN (${commaItemIds})`);

                for (let j = 0; j < itemResults.length; j++) {
                    itemMap.set(itemResults[j].id, itemResults[j].displayname);
                }
            }

            let recurringAmount = 0;
            let intervalStatus = '';
            for (let i = 0; i < lineCount; i++) {
                recurringAmount = getFloat(newRecord.getSublistValue('priceinterval', 'recurringamount', i));
                intervalStatus = parse(newRecord.getSublistValue('priceinterval', 'status', i));

                if (recurringAmount > 0 && intervalStatus !== 'TERMINATED') {
                    // * BV * 08-02-2024 * NSDEV- 2166 Reduced Marketing Blob to only include items with recurring amount
                    itemObject = {};
                    itemObject.brand = 'WP Engine';
                    lineItemId = parse(newRecord.getSublistValue('priceinterval', 'item_display', i));
                    itemId = getInt(newRecord.getSublistValue('priceinterval', 'item', i));
                    if (lineItemId === hostingItemId) {
                        itemObject.category = 'hosting plan';
                        itemObject.name =
                            itemMap.get(subscriptionPlanNameId) ?? parse(newRecord.getValue('subscriptionplanname'));
                    } else {
                        itemObject.category = 'addon';
                        itemObject.name = itemMap.get(itemId) ?? lineItemId;
                    }
                    itemObject.mrr = getFloat(
                        newRecord.getSublistValue('subscriptionline', 'custrecord_wpe_subscription_line_mrr', i)
                    );
                    if (itemObject.mrr === 0) {
                        itemObject.mrr = getFloat(newRecord.getSublistValue('priceinterval', 'recurringamount', i));
                    }
                    itemObject.price = getFloat(newRecord.getSublistValue('priceinterval', 'totalintervalvalue', i));
                    itemObject.product_id = parse(newRecord.getSublistValue('priceinterval', 'item_display', i));
                    itemObject.quantity = parse(newRecord.getSublistValue('priceinterval', 'quantity', i));
                    itemObject.sku = itemObject.product_id;
                    itemObject.variant = parse(
                        newRecord.getSublistValue('priceinterval', 'frequency', i)
                    ).toLowerCase();
                    result.push(itemObject);
                }
            }
        }
        return result;
    }

    /*
     * Moves the external ID from terminated/original subscription to the new subscription.
     * @param {number} newSubscriptionId - The ID of the subscription to which the external ID will be moved (new subscription).
     * @param {string} targetExternalId - The external ID value of original subscription.
     * @param {number} originalSubscriptionId - The ID of the subscription from which the external ID will be moved (original subscription).
     */
    function moveExternalId(newSubscriptionId, targetExternalId, originalSubscriptionId) {
        let wpeErrorLogContext = 'restlet_utils-moveExternalId';
        let logger = {
            newSubscriptionId,
            targetExternalId,
            originalSubscriptionId,
            originalSubscriptionExternalId: 0
        };
        try {
            let newSubscriptionIdValue = getInt(newSubscriptionId);
            logger.newSubscriptionIdValue = newSubscriptionIdValue;
            let originalSubscriptionIdValue = getInt(originalSubscriptionId);
            logger.originalSubscriptionIdValue = originalSubscriptionIdValue;
            let originalSubscriptionExternalId = 0;
            let sql = `SELECT externalid FROM subscription
                        WHERE subscription.id = ${originalSubscriptionIdValue}`;
            logger.sql = sql;
            let queryResultsObj = runQuery(sql);
            logger.queryResultsObj = queryResultsObj;
            if (queryResultsObj && queryResultsObj.length > 0) {
                originalSubscriptionExternalId = queryResultsObj[0].externalid;
                logger.originalSubscriptionExternalId = originalSubscriptionExternalId;
            }

            if (
                newSubscriptionIdValue > 0 &&
                originalSubscriptionIdValue > 0 &&
                originalSubscriptionExternalId.startsWith('S')
            ) {
                if (!isNullOrWhitespace(targetExternalId)) {
                    record.submitFields({
                        type: record.Type.SUBSCRIPTION,
                        id: originalSubscriptionIdValue,
                        values: { externalid: parse(originalSubscriptionIdValue) }
                    });
                    logger.originalSubscriptionIdValueMessage = `External Id (${originalSubscriptionExternalId}) was reset after move to subscription Id: ${originalSubscriptionIdValue}`;

                    wpeLog({
                        message: `External Id (${targetExternalId}) was reset to ${originalSubscriptionIdValue} after move it to subscription Id: ${newSubscriptionIdValue}`,
                        context: wpeErrorLogContext,
                        logLevel: 'information',
                        actionType: 'Update',
                        subscriptionId: originalSubscriptionIdValue
                    });

                    record.submitFields({
                        type: record.Type.SUBSCRIPTION,
                        id: newSubscriptionIdValue,
                        values: { externalid: parse(targetExternalId) }
                    });
                    logger.newSubscriptionIdValueMessage = `External Id (${targetExternalId}) moved from subscription ${originalSubscriptionIdValue} to subscription ${newSubscriptionIdValue}`;

                    wpeLog({
                        message: `External Id (${targetExternalId}) moved from subscription ${originalSubscriptionIdValue} to subscription ${newSubscriptionIdValue}`,
                        context: wpeErrorLogContext,
                        logLevel: 'information',
                        actionType: 'Update',
                        subscriptionId: newSubscriptionIdValue
                    });
                }
            }
            wpeErrorLog({
                message: `Entering/Leaving newSubscriptionId: ${newSubscriptionId} originalSubscriptionId: ${originalSubscriptionId} LOGGING`,
                location: wpeErrorLogContext,
                data: JSON.stringify(logger, null, 2)
            });
        } catch (error) {
            wpeErrorLog({
                message: `Error: ${error.message} newSubscriptionId: ${newSubscriptionId} originalSubscriptionId: ${originalSubscriptionId} LOGGING`,
                callStack: `${error.stack || ''}`,
                location: wpeErrorLogContext + '-Catch',
                level: 'exception',
                data: JSON.stringify(logger, null, 2)
            });
        }
    }

    /**
     * Calculates the expiration date of a discount applied to a subscription.
     * @param {number} subscriptionId - The ID of the subscription.
     * @returns {Object} - An object containing the applied discount expiration date and a flag indicating if the discount is expired. null if an error occurs.
     * @example { appliedDiscountExpirationDate: new Date(), appliedDiscountIsExpired: false }
     */
    function calculateDiscountExpirationDate(subscriptionId) {
        let logger = {};
        logger.ERRORS = [];
        logger.location = 'wpe_restlet_utils-calculateDiscountExpirationDate';
        logger.calculateDiscountExpirationDate_ENTERING = {
            subcriptionId: subscriptionId
        };
        let appliedDiscountExpirationDate;
        let appliedDiscountIsExpired = false;
        let numberOfReccurencesAllowed = null;
        let subscriptionDetailsSQL = null;
        let subscriptionDetails = null;
        let subscriptionTerm = null;
        let divisor = null;
        let numberOfMonths = null;
        let returnObject = null;
        try {
            if (!isNullOrWhitespace(subscriptionId)) {
                subscriptionDetailsSQL = `SELECT
                    subscription.nextRenewalStartDate,
                    subscription.startDate,
                    subscription.DEFAULTRENEWALTERM,
                    customrecord_wpe_applied_discounts.id,
                    CUSTOMLIST_BILLING_RECURRENCE_LIST.name,
                    customrecord_wpe_applied_discounts.custrecord_wpe_recurrence_applied
                    FROM customrecord_wpe_applied_discounts
                    INNER JOIN subscription on CUSTOMRECORD_WPE_APPLIED_DISCOUNTS.custrecord_wpe_subscription = subscription.id
                    INNER JOIN CUSTOMLIST_BILLING_RECURRENCE_LIST on CUSTOMRECORD_WPE_APPLIED_DISCOUNTS.custrecord_wpe_duration_applied_discount = CUSTOMLIST_BILLING_RECURRENCE_LIST.id
                    WHERE  subscription.id = ${subscriptionId}`;

                subscriptionDetails = runQuery(subscriptionDetailsSQL);
                logger.subscriptionDetails = subscriptionDetails;

                if (subscriptionDetails && subscriptionDetails.length > 0) {
                    numberOfReccurencesAllowed = subscriptionDetails[0].custrecord_wpe_recurrence_applied;
                    logger.numberOfReccurencesAllowed = numberOfReccurencesAllowed;
                    subscriptionTerm = convertAppliedDiscountDurationToSubTerm(subscriptionDetails[0].name);
                    logger.subscriptionTerm = subscriptionTerm;
                    divisor = getMonthlyTermDivisorFromInitialTerm(subscriptionTerm.id);
                    logger.divisor = divisor;
                    numberOfMonths = numberOfReccurencesAllowed * divisor;
                    logger.numberOfMonths = numberOfMonths;
                    if (numberOfMonths > 1) {
                        logger.startDate = subscriptionDetails[0].startDate;
                        appliedDiscountExpirationDate = addMonths(
                            new Date(subscriptionDetails[0].startdate),
                            numberOfMonths - 1
                        );
                        logger.appliedDiscountExpirationDate = appliedDiscountExpirationDate;
                    }

                    if (new Date() >= new Date(appliedDiscountExpirationDate)) {
                        appliedDiscountIsExpired = true;
                    }
                } else {
                    logger.ERRORS.push(
                        `No promotion details found for subscription ${subscriptionId} - subscriptionDetails: ${subscriptionDetails}`
                    );
                }
            } else {
                logger.ERRORS.push('SubcriptionId is null or empty');
            }

            wpeErrorLog({
                message: `Leaving-${logger.location} for subscription ${subscriptionId}-LOGGING`,
                location: logger.location,
                level: !isNullOrWhitespace(logger.ERRORS) ? 'error' : 'trace',
                data: JSON.stringify(logger, null, 2)
            });

            returnObject = { appliedDiscountExpirationDate, appliedDiscountIsExpired };
        } catch (error) {
            wpeErrorLog({
                message: `Exception for ${subscriptionId}: ${error.message}-LOGGING`,
                location: `${logger.location}-Catch`,
                level: 'exception',
                data: JSON.stringify(logger, null, 2),
                callStack: error.stack || ''
            });
            throw error;
        }
        return returnObject;
    }

    /**
     * Converts the applied discount duration to a subscription term.
     * @description This function is used to convert the applied discount duration to sub term
     * @param {string} termName - The name of the term to convert.
     * @returns {Object} - The subscription term object.
     */
    function convertAppliedDiscountDurationToSubTerm(termName) {
        let wpeErrorLogContext = 'wpe_restlet_utils-convertAppliedDiscountDurationToSubTerm';
        let logger = { entering: wpeErrorLogContext };
        logger.parameters = { termName: termName };
        let result = null;
        try {
            if (!isNullOrWhitespace(termName)) {
                const sql = `SELECT id, name FROM subscriptionTerm where lower(name) = lower('${termName}') and isinactive = 'F'`;
                logger.sql = sql;
                let termQueryResult = runQuery(sql);
                logger.term = termQueryResult ?? 'null';
                if (termQueryResult && termQueryResult.length > 0) {
                    if (termQueryResult.length === 1) {
                        result = termQueryResult[0];
                        logger.result = result;
                    } else {
                        wpeErrorLog({
                            message: `Multiple Active subscription terms found for term name ${termName}`,
                            location: 'wpe_restlet_utils-convertAppliedDiscountDurationToSubTerm',
                            level: 'error',
                            data: JSON.stringify(termQueryResult, null, 2),
                            slackChannels: 'netsuite-admins'
                        });
                    }
                } else {
                    logger.ERROR = `No subscription term found for ${termName}`;
                }
            }
            wpeErrorLog({
                message: 'Entering/Leaving ' + wpeErrorLogContext + ` - LOGGING`,
                location: wpeErrorLogContext,
                level: 'trace',
                data: JSON.stringify(logger, null, 2)
            });
        } catch (error) {
            wpeErrorLog({
                message: `${error.message} - LOGGING`,
                callStack: `${error.stack || ''}`,
                location: wpeErrorLogContext + '-Catch',
                level: 'exception',
                data: JSON.stringify(logger, null, 2)
            });
        }
        return result;
    }

    /**
     * Converts the subscription term to applied discount duration.
     * @description This function is used to convert the subscription term to an applied discount duration
     * @param {string} termName - The name of the term to convert.
     * @returns {Object} - The customlist_billing_recurrence_list object.
     */
    function convertSubTermToAppliedDiscountDuration(termName) {
        let wpeErrorLogContext = 'wpe_restlet_utils-convertSubTermToAppliedDiscountDuration';
        let logger = { entering: termName };
        logger.parameters = ``;
        let result = null;
        if (!isNullOrWhitespace(termName)) {
            const sql = `SELECT id, name FROM customlist_billing_recurrence_list
                            where lower(name) = lower('${termName}') and isinactive = 'F'`;
            logger.sql = sql;
            let term = runQuery(sql);
            logger.term = term ?? 'null';
            if (term && term.length > 0) {
                if (term.length === 1) {
                    result = term[0];
                } else {
                    wpeErrorLog({
                        message: `Multiple Active customlist_billing_recurrence_list found for term name ${termName}`,
                        location: 'wpe_restlet_utils-convertSubTermToAppliedDiscountDuration',
                        level: 'error',
                        data: JSON.stringify(term, null, 2),
                        slackChannels: 'netsuite-admins'
                    });
                }
            } else {
                logger.ERROR = `No customlist_billing_recurrence_list found for ${termName}`;
            }
        }
        wpeErrorLog({
            message: 'Entering/Leaving ' + wpeErrorLogContext + ` - LOGGING`,
            location: wpeErrorLogContext,
            level: 'trace',
            data: JSON.stringify(logger, null, 2)
        });

        return result;
    }

    /**
     * Retrieves the sales order ID associated with a given subscription ID.
     *
     * @param {string} subscriptionId - The ID of the subscription.
     * @returns {number} - The internal ID of the sales order.
     */
    function getSalesOrderFromSubscription(subscriptionId) {
        let salesOrderId = null;
        let wpeErrorLogContext = 'wpe_restlet_utils-getSalesOrderFromSubscription';
        if (!isNullOrWhitespace(subscriptionId)) {
            try {
                let salesOrderSql = `SELECT salesorder FROM subscription WHERE subscription.id = ${subscriptionId}`;
                let salesOrderSqlResult = runQuery(salesOrderSql);

                if (salesOrderSqlResult && salesOrderSqlResult.length > 0) {
                    salesOrderId = salesOrderSqlResult[0].salesorder;
                }
                return salesOrderId;
            } catch (error) {
                wpeErrorLog({
                    message: `Error in getSalesOrderFromSubscription ${subscriptionId}: ${error.message}`,
                    location: `${wpeErrorLogContext}-Catch`,
                    level: 'exception'
                });
            }
        } else {
            wpeErrorLog({
                message: `Error in getSalesOrderFromSubscription: subscriptionId is null or empty`,
                location: wpeErrorLogContext,
                level: 'error'
            });
        }
        return salesOrderId;
    }

    /**
     * Calls a NetSuite RESTlet script either synchronously or asynchronously.
     *
     * @param {string} scriptId - The internal ID of the script record.
     * @param {string} deploymentId - The internal ID of the script deployment record.
     * @param {Object} body - The request payload to be sent to the RESTlet.
     * @param {boolean} isAsync - Determines if the call should be asynchronous.
     * @returns {string|undefined} - The response body from the RESTlet if the call is synchronous.
     *
     * @throws {Error} - Throws an error if the RESTlet call fails.
     */
    function callEventlet(scriptId, deploymentId, body, isAsync = false) {
        let logger = {};
        let wpeErrorLogContext = 'wpe_restlet_utils-callEventlet';

        logger.callEventlet_ENTERING = {
            location: wpeErrorLogContext,
            scriptId,
            deploymentId,
            body,
            isAsync
        };
        try {
            let eventletResponse = null;
            let eventletUrl = url.resolveScript({
                scriptId: scriptId,
                deploymentId: deploymentId,
                returnExternalUrl: true
            });

            let header = [];
            header['Content-Type'] = 'application/json';
            header['Accept'] = 'application/json';

            if (parseBool(isAsync) === false) {
                eventletResponse = https.post({
                    header: header,
                    url: eventletUrl,
                    body: JSON.stringify(body)
                });

                logger.callEventlet_LEAVING = {
                    eventletUrl,
                    responseBody: eventletResponse.body
                };

                wpeErrorLog({
                    message: `Leaving ${logger.callEventlet_ENTERING.location}. eventletResponse: ${JSON.stringify(
                        eventletResponse
                    )}`,
                    location: logger.callEventlet_ENTERING.location,
                    request: JSON.stringify(body),
                    response: JSON.stringify(eventletResponse),
                    data: JSON.stringify(logger, null, 2)
                });

                return eventletResponse.body;
            } else {
                https.post
                    .promise({
                        header: header,
                        url: eventletUrl,
                        body: JSON.stringify(body)
                    })
                    .then(function (postResponse) {
                        wpeErrorLog({
                            message: `Leaving PROMISE ${
                                logger.callEventlet_ENTERING.location
                            }. eventletResponse: ${JSON.stringify(postResponse)}`,
                            location: logger.callEventlet_ENTERING.location,
                            request: JSON.stringify(body),
                            response: JSON.stringify(eventletResponse),
                            data: JSON.stringify(logger, null, 2)
                        });
                    });
            }
        } catch (error) {
            wpeErrorLog({
                message: `Exception in ${logger.callEventlet_ENTERING.location}: ${error.message}`,
                location: logger.callEventlet_ENTERING.location,
                level: 'exception',
                callStack: error.stack || '',
                data: JSON.stringify(logger, null, 2)
            });
        }
    }

    /**
     * Function to safely return JSON object
     * @param {string} string string to be parsed
     * @returns {object} - parsed javasript object
     */
    function getJSON(string) {
        let result = null;
        if (!isNullOrWhitespace(string)) {
            try {
                result = JSON.parse(string);
            } catch (e) {
                // do nothing
            }
        }
        return result;
    }

    /**
     * formats the javascript date to format mm/dd/yyyy
     * @param {Date} date - date object to format as a string with leading zeros
     * @returns {string} - formatted date string 01/01/2024
     */
    function formatDateWithLeadingZeros(date) {
        let result = '';
        if (date && getType(date) === 'date') {
            const day = addZeros(date.getDate(), 2);
            const month = addZeros(date.getMonth() + 1, 2); // Months are zero-based
            const year = date.getFullYear();
            result = `${month}/${day}/${year}`;
        }
        return result;
    }

    /**
     * Retrieves the subscription status for a given subscription ID.
     *
     * @param {number} subscriptionId - The ID of the subscription to retrieve the status for.
     * @returns {string|null} The subscription status, or null if not found or an error occurs.
     */
    function getSubscriptionStatus(subscriptionId) {
        let logger = {};
        logger.ERRORS = [];
        logger.getSubscriptionStatusLocation = 'wpe_restlet_utils-getSubscriptionStatus';
        logger.getSubscriptionStatus_ENTERING = {
            subscriptionId
        };
        let subscriptionStatus = null;

        try {
            if (!isNullOrWhitespace(subscriptionId)) {
                let sql = `SELECT billingsubscriptionstatus FROM subscription WHERE id = ${subscriptionId}`;
                logger.getSubscriptionStatus_sql = sql;

                let queryResultsObj = runQuery(sql);

                if (queryResultsObj && Array.isArray(queryResultsObj) && queryResultsObj.length > 0) {
                    subscriptionStatus = queryResultsObj[0].billingsubscriptionstatus;
                    logger.getSubscriptionStatus_subscriptionStatus = subscriptionStatus;
                } else {
                    logger.ERRORS.push(`Error in getSubscriptionStatus function fetching subscription status.`);
                }

                logger.getSubscriptionStatus_LEAVING = {
                    sql,
                    subscriptionId,
                    subscriptionStatus,
                    queryResultsObj
                };
            } else {
                logger.ERRORS.push('SubscriptionId is null or empty');
            }

            if (!isNullOrWhitespace(logger.ERRORS)) {
                wpeErrorLog({
                    message: `Error in getSubscriptionStatus subscriptionId ${subscriptionId} function fetching subscription status: ${JSON.stringify(
                        logger.ERRORS
                    )} LOGGING`,
                    location: logger.getSubscriptionStatusLocation,
                    data: JSON.stringify(logger, null, 2),
                    level: 'error'
                });
            }
        } catch (error) {
            wpeErrorLog({
                message: `Error in getSubscriptionStatus function fetching subscription status for subscriptionid: ${subscriptionId} - ${error.message} LOGGING`,
                location: logger.getSubscriptionStatusLocation,
                data: JSON.stringify(logger, null, 2),
                level: 'exception',
                callStack: error.stack || ''
            });
        }

        return subscriptionStatus;
    }

    // HTML HELPER UTILS STARTS

    /**
     * Render the HTML table with an addon information
     * @param {Array} addons list of addons for the current subscription
     * @returns {void}
     */
    function updateAddonsTable(addons) {
        let htmlContent = '';
        if (addons && !addons.length) {
            htmlContent = '<p>No Addons!</p>';
        } else {
            htmlContent = buildHtmlTable(addons);
        }

        document.getElementById('wrapper').innerHTML = htmlContent;
    }

    /**
     *
     * @param {Array} addons array of addons' objects (e.g. [{name: "addon_name", quantity: 1, price: 1.00}])
     *
     * @returns {string} html string
     */
    function buildHtmlTable(addons) {
        // CSS HTML Table Styling
        let cssStyles = `
            .addon-table {
                width: 1435px;
                border-collapse: collapse;
                border: 1px solid #ccc;
                margin-top: 20px;
            }

            .addon-header {
                background-color: #f0f0f0;
                padding: 10px;
                text-align: left;
                font-weight: bold;
            }

            .addon-line {
                padding: 10px;
                border-top: 1px solid #ccc;
            }
        `;

        let html = '';
        let body = [];

        // Add table headers as the first row
        let headers = Object.keys(addons[0]);
        body.push(headers);

        for (let i = 0; i < addons.length; i++) {
            let row = [];
            for (let j = 0; j < headers.length; j++) {
                row.push(addons[i][headers[j]]);
            }
            body.push(row);
        }

        if (body.length > 0) {
            html = `<table class=${'addon-table'}>`;
            html += '<tr>';
            for (let j = 0; j < headers.length; j++) {
                //make header coulmn rows with a capital letter
                let capitalizedHeader = headers[j].charAt(0).toUpperCase() + headers[j].slice(1);
                html += `<th class=${'addon-header'}>` + capitalizedHeader + '</th>';
            }
            html += '</tr>';
            for (let i = 1; i < body.length; i++) {
                html += '<tr>';
                for (let j = 0; j < body[i].length; j++) {
                    html += `<td class="${'addon-line'}">` + body[i][j] + '</td>';
                }
                html += '</tr>';
            }
            html += '</table>';
        }

        html = '<style>' + cssStyles + '</style>' + html;

        return html;
    }

    /**
     *
     * @param {Object} subscriptionRecord current subscription object
     * @returns {Array} list of addons for the current subscription
     */
    function collectAddonReccuringField(subscriptionRecord) {
        let lines = subscriptionRecord.getLineCount({ sublistId: 'priceinterval' });
        let addons = [];

        for (let i = 0; i < lines; i++) {
            let catalogType = parse(
                subscriptionRecord.getSublistValue({
                    sublistId: 'priceinterval',
                    fieldId: 'catalogtype',
                    line: i
                })
            );

            if (catalogType === 'ADD_ON') {
                let addonObj = {};
                addonObj.name = subscriptionRecord.getSublistValue({
                    sublistId: 'priceinterval',
                    fieldId: 'item_display',
                    line: i
                });
                addonObj.quantity = subscriptionRecord.getSublistValue({
                    sublistId: 'priceinterval',
                    fieldId: 'quantity',
                    line: i
                });
                addonObj.amount = subscriptionRecord.getSublistValue({
                    sublistId: 'priceinterval',
                    fieldId: 'recurringamount',
                    line: i
                });

                addons.push(addonObj);
            }
        }

        return addons;
    }

    /**
     * Toggles the enabled/disabled state of two submit buttons and manages loading animations.
     *
     * @param {boolean} enabled - Determines whether the submit buttons should be enabled or disabled.
     * If false, the loading animation will start.
     */

    function toggleSubmit(enabled) {
        // variable "document" would be available globally
        let submitButton = document.getElementById('submitter');
        let secondarySubmitButton = document.getElementById('secondarysubmitter');

        if (submitButton instanceof HTMLElement) {
            submitButton.disabled = !enabled;
            if (secondarySubmitButton instanceof HTMLElement) {
                secondarySubmitButton.disabled = !enabled;
            }

            if (enabled === false) {
                startLoadingAnimation(submitButton, secondarySubmitButton);
            }
        }
    }

    /**
     * Starts a loading animation for two submit buttons by alternating their display value between
     * 'Processing' and an empty string every second.
     *
     * @param {HTMLElement} loadingButton - The primary button element to animate.
     * @param {HTMLElement} secondaryLoadingButton - The secondary button element to animate.
     * @param {Object} globalInterval - An object to hold the interval ID.
     */
    function startLoadingAnimation(loadingButton, secondaryLoadingButton) {
        if (loadingButton instanceof HTMLElement) {
            loadingButton.style.width = '100px';
            if (secondaryLoadingButton instanceof HTMLElement) {
                secondaryLoadingButton.style.width = '100px';
            }

            setInterval(() => {
                loadingButton.value = loadingButton.value === 'Processing' ? '' : 'Processing';
                if (secondaryLoadingButton instanceof HTMLElement) {
                    secondaryLoadingButton.value = secondaryLoadingButton.value === 'Processing' ? '' : 'Processing';
                }
            }, 1000);
        }
    }

    // HTML HELPER UTILS ENDS

    /**
     * Retrieves the subscription recurrence ID based on the provided subscription frequency.
     *
     * @param {string} subscriptionFrequency - The frequency of the subscription (e.g., 'Monthly', 'Yearly').
     * @returns {string|null} The ID of the subscription recurrence if a match is found, otherwise null.
     */
    function getSubscriptionRecurrenceId(subscriptionFrequency = 'Monthly') {
        const wpeErrorLogContext = 'wpe_restlet_utils-getSubscriptionRecurrenceId';
        let logger = {};
        logger.ERRORS = [];
        let result = null;

        try {
            const subscriptionRecurrencesSQL = `SELECT id, name FROM subscriptionTerm
                                                    WHERE LOWER(name) = LOWER('${subscriptionFrequency}')`;

            logger.subscriptionRecurrencesSQL = subscriptionRecurrencesSQL;

            // Execute the SQL query
            const sqlResult = runQuery(subscriptionRecurrencesSQL);

            if (sqlResult.length > 0) {
                result = sqlResult[0].id;
                logger.result = result;
            } else {
                logger.ERRORS.push(`No match found for ${subscriptionFrequency}`);
            }

            wpeErrorLog({
                message: 'Entering/Leaving ' + wpeErrorLogContext + ' LOGGING',
                location: wpeErrorLogContext,
                level: isNullOrWhitespace(logger.ERRORS) ? 'trace' : 'error',
                data: JSON.stringify(logger, null, 2)
            });

            return result;
        } catch (error) {
            wpeErrorLog({
                message: `${error.message} LOGGING`,
                callStack: `${error.stack || ''}`,
                location: wpeErrorLogContext + '-Catch',
                level: 'exception',
                data: JSON.stringify(logger, null, 2)
            });
        }
    }

    /**
     * Retrieves the latest subscription plan ID from a given subscription family.
     *
     * @param {string} familyId - The ID of the subscription family.
     * @returns {string|null} The ID of the latest subscription plan, or null if not found.
     */
    function retrieveLatestSubscriptionPlanFromFamily(familyId) {
        let subscriptionPlanId = null;

        if (!isNullOrWhitespace(familyId)) {
            let sql = `SELECT
                        MAX(subscriptionplan.id) AS subscription_plan_id
                        FROM subscriptionplan
                        WHERE subscriptionplan.isInactive = 'F'
                        AND subscriptionPlan.custitem_wpe_subscription_family = ${familyId}`;

            let result = runQuery(sql);
            if (result.length > 0) {
                subscriptionPlanId = result[0].subscription_plan_id;
            }
        }
        return subscriptionPlanId;
    }
    /**
     * Retrieves the subscription ID associated with a given transaction ID.
     *
     * @param {string} transactionId - The ID of the transaction to retrieve the subscription ID for.
     * @returns {string|null} The subscription ID if found, otherwise null.
     *
     */
    function getSubscriptionIdFromTransaction(transactionId) {
        let logger = { transactionId, wpeErrorLogContext: 'wpe_restlet_utils-getSubscriptionIdFromTransaction' };
        let subscriptionId = null;

        try {
            if (!isNullOrWhitespace(transactionId)) {
                let sql = `SELECT subscription.id AS subscription_id,
                    FROM transactionLine
                    JOIN transaction ON transactionLine.transaction = transaction.id
                    JOIN subscription ON transactionLine.subscription = subscription.id
                    WHERE transaction.id = ${transactionId}
                    GROUP BY subscription.id`;
                logger.sql = sql;

                let queryResultsObj = runQuery(sql);
                logger.queryResultsObj = queryResultsObj;

                if (queryResultsObj.length > 0) {
                    subscriptionId = queryResultsObj[0].subscription_id;
                    logger.subscriptionId = subscriptionId;
                } else {
                    logger.noSubscriptionFoundMessage = `No subscription found for transaction ID: ${transactionId}`;
                }
            } else {
                throw new Error('TransactionId is null or empty');
            }

            wpeErrorLog({
                message: `Entering/Leaving ${logger.wpeErrorLogContext} for transaction ${transactionId} LOGGING`,
                location: logger.wpeErrorLogContext,
                level: isNullOrWhitespace(logger.ERRORS) ? 'trace' : 'errorr',
                data: JSON.stringify(logger, null, 2)
            });
        } catch (error) {
            wpeErrorLog({
                message: `Error: ${error.message} for transaction ${transactionId} LOGGING`,
                callStack: `${error.stack || ''}`,
                location: `${logger.wpeErrorLogContext}-Catch`,
                level: 'exception',
                data: JSON.stringify(logger, null, 2)
            });
        }

        return subscriptionId;
    }

    /**
     * Updates the transaction number of a given record type with a specific suffix.
     *
     * @param {string} recordType - The type of the record (e.g., 'invoice', 'creditmemo').
     * @param {number} transactionId - The ID of the transaction to be updated.
     * @param {string} contextLocation - The context location for logging purposes.
     * @returns {boolean} - Returns true if the record was successfully submitted, otherwise false.
     */
    function updateTransactionNumber(recordType = 'invoice', transactionId) {
        let transactionPrefix = 'INV';
        let wpeErrorLogContext = 'wpe_restlet_utils-updateTransactionNumber';
        let logger = {};
        logger.ERRORS = [];
        logger.wpeErrorLogContext = wpeErrorLogContext;
        logger.entering = {
            recordType,
            transactionId
        };

        let recordSubmitted = false;

        if (!isNullOrWhitespace(recordType) && !isNullOrWhitespace(transactionId)) {
            if (recordType !== 'invoice') {
                transactionPrefix = 'CM';
            }
            recordSubmitted = record.submitFields({
                type: recordType,
                id: transactionId,
                values: {
                    tranid: transactionPrefix + transactionId
                },
                options: {
                    enableSourcing: false,
                    ignoreMandatoryFields: true
                }
            });
            if (getInt(recordSubmitted) > 0) {
                wpeLog({
                    message: `${capitalizeFirstLetter(
                        recordType
                    )} Number was updated to ${transactionPrefix}${transactionId} (${transactionId})`,
                    context: wpeErrorLogContext,
                    logLevel: 'debug',
                    recordType: recordType,
                    transactionId: transactionId
                });
            }
        } else {
            logger.ERRORS.push(`RecordType: ${recordType} or TransactionId: ${transactionId} is null or empty`);
        }

        wpeErrorLog({
            message: 'Entering/Leaving ' + wpeErrorLogContext + ' LOGGING',
            location: wpeErrorLogContext,
            data: JSON.stringify(logger, null, 2),
            level: isNullOrWhitespace(logger.ERRORS) ? 'trace' : 'error'
        });

        return recordSubmitted;
    }

    /**
     * Converts a Stripe time stamp (seconds since epoch) to a Date object.
     * @param {int} stripeTimeStamp - time stamp from stripe API
     * @returns {Date} - date object
     */
    function stripeTimeStampToDate(stripeTimeStamp) {
        // Initialize the return value to a failure
        let result = null;
        // Validate Mandatory Parameters
        if (!isNullOrWhitespace(stripeTimeStamp)) {
            // Do the thing
            result = new Date(stripeTimeStamp * 1000);
        }
        return result;
    }

    /**
     * Retrieves the Payment Method for the given customer.  null if not found.
     * @param {int} customerId - The internal ID of the customer record.
     * @returns {object} {custentity_customer_payment_type, name}
     */
    function getCustomerPaymentMethod(customerId) {
        let wpeErrorLogContext = 'wpe_restlet_utils-getCustomerPaymentMethod';
        let logger = { entering: wpeErrorLogContext, customerId };
        logger.parameters = ``;
        // Initialize the return value to a failure
        let result = null;
        // Validate Mandatory Parameters
        if (!isNullOrWhitespace(customerId)) {
            // Do the thing
            logger.sql = `SELECT custentity_customer_payment_type, paymentmethod.name FROM customer
                            INNER JOIN paymentmethod on paymentmethod.id = customer.custentity_customer_payment_type
                            WHERE customer.id = ${customerId}`;
            let customerPaymentMethodResults =
                runQuery(`SELECT custentity_customer_payment_type, paymentmethod.name FROM customer
                            INNER JOIN paymentmethod on paymentmethod.id = customer.custentity_customer_payment_type
                            WHERE customer.id = ${customerId}`);
            logger.customerPaymentMethodResults = customerPaymentMethodResults;
            if (customerPaymentMethodResults.length > 0) {
                result = customerPaymentMethodResults[0];
            }
        }
        wpeErrorLog({
            message: 'Entering/Leaving ' + wpeErrorLogContext + ` customerId: ${customerId} - LOGGING`,
            location: wpeErrorLogContext,
            level: 'trace',
            data: JSON.stringify(logger, null, 2)
        });

        return result;
    }

    /**
     * Retrieves the AR Account internal id for the given customer.  null if not found.
     * @param {int} customerId - The internal ID of the customer record.
     * @returns {int} AR Account internal id
     */
    function getArAccountByCustomer(customerId) {
        let wpeErrorLogContext = 'wpe_restlet_utils-getArAccountByCustomer';
        let logger = { entering: wpeErrorLogContext, customerId };
        logger.parameters = `customerId: ${customerId}`;
        // Initialize the return value to a failure
        let esmConfig = new EsmConfig();
        let result = esmConfig.defaults.GL_ACCOUNTS.AR_ACCOUNT_JPMC;
        // Validate Mandatory Parameters
        if (!isNullOrWhitespace(customerId)) {
            // Do the thing
            let paymentMethod = getCustomerPaymentMethod(customerId);
            logger.paymentMethod = paymentMethod;
            if (paymentMethod && paymentMethod.name === 'Stripe') {
                result = esmConfig.defaults.GL_ACCOUNTS.AR_ACCOUNT; // Stripe
                logger.stripeResult = result;
            }
        }
        logger.result = result;
        wpeErrorLog({
            message: 'Entering/Leaving ' + wpeErrorLogContext + ` customerId: ${customerId} - LOGGING`,
            location: wpeErrorLogContext,
            level: 'trace',
            data: JSON.stringify(logger, null, 2)
        });

        return result;
    }

    /**
     * Retrieves subscription terms from the database.
     *
     * Executes a SQL query to select the name and id from the subscriptionTerm table.
     *
     * @returns {Array<Object>} An array of objects containing the subscription term name and id.
     */
    function retrieveSubscriptionTerms() {
        return runQuery(`SELECT name, id FROM subscriptionTerm`);
    }

    /**
     * dateToString - Returns the date as a string in Month/Day/Year
     * OPTIONAL @param {date} date - date to convert to a string.
     *                               if not passed or not a date
     *                               it will be the current date
     * OPTIONAL @param {boolean} leadingZero Pass true to return leading Zeros
     * @returns {string} - date string in the format M/D/YYYY or MM/DD/YYYY if leadingZero is true
     */
    function dateToString(date, leadingZero = false, comment = '') {
        let wpeErrorLogContext = 'wpe_restlet_utils-dateToString';
        let logger = { entering: wpeErrorLogContext };
        logger.comment = comment;
        logger.parameters = `date: ${date}`;
        let passedDate = date;
        if (!isDate(passedDate)) {
            logger.notIsDate = true;
            passedDate = new Date();
            logger.passedDate = passedDate;
        }
        let dayOfMonth = 0;
        let monthOfYear = 0;

        if (leadingZero && leadingZero === true) {
            dayOfMonth = ('0' + passedDate.getDate()).slice(-2);
            monthOfYear = ('0' + (passedDate.getMonth() + 1)).slice(-2);
        } else {
            dayOfMonth = passedDate.getDate();
            monthOfYear = passedDate.getMonth() + 1;
        }
        logger.return = `${monthOfYear}/${dayOfMonth}/${passedDate.getFullYear()}`;
        wpeErrorLog({
            message: 'Entering/Leaving ' + wpeErrorLogContext + ` - LOGGING`,
            location: wpeErrorLogContext,
            level: 'trace',
            data: JSON.stringify(logger, null, 2)
        });

        return `${monthOfYear}/${dayOfMonth}/${passedDate.getFullYear()}`;
    }

    /**
     * Returns the current time in CST
     * @returns {datetime} - Date and time in CST US (Instance Time)
     */
    function centralTime() {
        return new Date();
    }

    /**
     *
     * @param {datetime} utcDateTime - date time in UTC
     * @returns {string} - date time in CST US (Instance Time)
     */
    function centralDate(utcDateTime) {
        let wpeErrorLogContext = 'wpe_restlet_utils-centralDate';
        let logger = { entering: wpeErrorLogContext };
        let defaultedUtcDateTime = utcDateTime;
        if (!isDate(defaultedUtcDateTime)) {
            logger.ERRORS = ['utcDateTime is not a date'];
            defaultedUtcDateTime = new Date();
        }
        logger.defaultedUtcDateTime = defaultedUtcDateTime.toUTCString() ?? null;
        // Initialize the return value to a failure
        let centralDateString = null;
        try {
            // Validate Mandatory Parameters
            if (!isNullOrWhitespace(defaultedUtcDateTime)) {
                // Do the thing
                centralDateString = defaultedUtcDateTime.toLocaleString('en-US', { timeZone: 'America/Chicago' });
                centralDateString = centralDateString.substr(0, centralDateString.indexOf(','));
                logger.jsCentralDateString = centralDateString;
                wpeErrorLog({
                    message: 'Entering/Leaving ' + wpeErrorLogContext + ' LOGGING',
                    location: wpeErrorLogContext,
                    level: 'trace',
                    data: JSON.stringify(logger, null, 2)
                });
            }
        } catch (error) {
            wpeErrorLog({
                message: `${error.message} LOGGING`,
                callStack: `${error.stack || ''}`,
                location: wpeErrorLogContext + '-Catch',
                level: 'exception',
                data: JSON.stringify(logger, null, 2)
            });
        }
        return centralDateString;
    }

    /**
     *
     * @param {number} milliseconds - number of milliseconds to wait
     */
    function sleep(milliseconds) {
        let request = https.get({
            url: 'https://httpstat.us/200?sleep=' + milliseconds,
            headers: null
        });

        wpeErrorLog({
            message: `request: ${JSON.stringify(request, null, 2)}`,
            request: ` ${JSON.stringify(request, null, 2)}`,
            location: 'restlet_utils-sleep'
        });
    }

    /**
     * Calculates the expiration date based on the subscription term, next renewal start date, and the number of recurrences allowed.
     *
     * @param {number} subscriptionTermId - The ID of the subscription term.
     * @param {Date} nextRenewalStartDate - The start date of the next renewal period.
     * @param {number} numberOfReccurencesAllowed - The number of recurrences allowed for the subscription.
     * @returns {Date|null} The calculated expiration date or null if the expiration date cannot be calculated.
     */
    function calculateExpirationDateByTerm(subscriptionTermId, nextRenewalStartDate, numberOfReccurencesAllowed) {
        let logger = {};
        let wpeErrorLogContext = 'wpe_restlet_utils-calculateExpirationDateByTerm';
        logger.ERRORS = [];
        logger.calculateExpirationDateByTerm_ENTERING = {
            subscriptionTermId,
            nextRenewalStartDate,
            numberOfReccurencesAllowed
        };
        let expirationDate = null;

        try {
            if (
                !isNullOrWhitespace(subscriptionTermId) &&
                !isNullOrWhitespace(nextRenewalStartDate) &&
                !isNullOrWhitespace(numberOfReccurencesAllowed)
            ) {
                //PRE-DEFAULTED DATE
                expirationDate = new Date(nextRenewalStartDate);
                logger.calculateExpirationDateByTerm_PREDEFAULTED = expirationDate;

                let monthlyTermDivisor = getMonthlyTermDivisorFromInitialTerm(subscriptionTermId);
                logger.calculateExpirationDateByTerm_monthlyTermDivisor = monthlyTermDivisor;

                if (getInt(numberOfReccurencesAllowed) > 0 && getInt(monthlyTermDivisor) > 0) {
                    // ANNUALLY TERM IS PREDEFINED
                    if (getInt(monthlyTermDivisor) < 12) {
                        // Have to use nextrenewalstartdate because for the leap year, the expiration date won't be correct
                        expirationDate = new Date(
                            new Date(nextRenewalStartDate).setMonth(
                                new Date(nextRenewalStartDate).getMonth() +
                                    (monthlyTermDivisor * numberOfReccurencesAllowed - 1)
                            )
                        );
                        logger.calculateExpirationDateByTerm_CALCULATED = expirationDate;
                    }
                }
            } else {
                logger.ERRORS.push(
                    `subscriptionTermId: ${subscriptionTermId}, nextRenewalStartDate: ${nextRenewalStartDate} or numberOfReccurencesAllowed: ${numberOfReccurencesAllowed} is null or empty`
                );
            }
            wpeErrorLog({
                message: 'Entering/Leaving ' + wpeErrorLogContext + ' LOGGING',
                location: wpeErrorLogContext,
                level: isNullOrWhitespace(logger.ERRORS) ? 'trace' : 'error',
                data: JSON.stringify(logger, null, 2)
            });
        } catch (error) {
            wpeErrorLog({
                message: `${error.message} LOGGING`,
                callStack: `${error.stack || ''}`,
                location: wpeErrorLogContext + '-Catch',
                level: 'exception',
                data: JSON.stringify(logger, null, 2)
            });
        }
        return expirationDate;
    }

    /**
     * Calculates the expiration date based on the subscription id,  and the number of recurrences allowed.
     *
     * @param {number} subscriptionId - The ID of the subscription id.
     * @param {number} numberOfReccurencesAllowed - The number of recurrences allowed for the subscription.
     * @returns {Date|null} The calculated expiration date or null if the expiration date cannot be calculated.
     */
    function calculateExpirationDate(subscriptionId, numberOfReccurencesAllowed) {
        let logger = {};
        let wpeErrorLogContext = 'wpe_restlet_utils-calculateExpirationDate';
        logger.ERRORS = [];
        logger.calculateExpirationDate_ENTERING = {
            subscriptionId,
            numberOfReccurencesAllowed
        };
        let expirationDate = null;

        try {
            if (!isNullOrWhitespace(subscriptionId) && !isNullOrWhitespace(numberOfReccurencesAllowed)) {
                //PRE-DEFAULTED DATE
                let sql = `SELECT startdate, defaultrenewalterm FROM subscription WHERE subscription.id = ${subscriptionId}`;
                logger.sql = sql;
                let queryResults = runQuery(sql);
                logger.queryResults = queryResults;

                if (queryResults.length > 0 && getInt(queryResults[0].defaultrenewalterm) > 0) {
                    let monthlyTermDivisor = getInt(
                        getMonthlyTermDivisorFromInitialTerm(getInt(queryResults[0].defaultrenewalterm))
                    );
                    logger.monthlyTermDivisor = monthlyTermDivisor;

                    if (getInt(numberOfReccurencesAllowed) > 0 && monthlyTermDivisor > 0) {
                        // ANNUALLY TERM IS PREDEFINED// comment: ??
                        //if (getInt(monthlyTermDivisor) < 12) {
                        // Have to use nextrenewalstartdate because for the leap year, the expiration date won't be correct
                        expirationDate = addMonths(
                            new Date(queryResults[0].startdate),
                            monthlyTermDivisor * numberOfReccurencesAllowed
                        );
                        logger.expirationDate = expirationDate;
                        //}
                    }
                }
            } else {
                logger.ERRORS.push(
                    `subscriptionTermId: ${subscriptionId} or numberOfReccurencesAllowed: ${numberOfReccurencesAllowed} is null or empty`
                );
            }
            wpeErrorLog({
                message: 'Entering/Leaving ' + wpeErrorLogContext + ' LOGGING',
                location: wpeErrorLogContext,
                level: isNullOrWhitespace(logger.ERRORS) ? 'trace' : 'error',
                data: JSON.stringify(logger, null, 2)
            });
        } catch (error) {
            wpeErrorLog({
                message: `${error.message} LOGGING`,
                callStack: `${error.stack || ''}`,
                location: wpeErrorLogContext + '-Catch',
                level: 'exception',
                data: JSON.stringify(logger, null, 2)
            });
        }
        return expirationDate;
    }

    /**
     *
     * @param {int} year - year to check
     * @returns {bool} - true if the year is a leap year, false otherwise
     */
    function isLeapYearFromYear(year) {
        let result = false;
        year = getInt(year);
        if (year > 0) {
            result = (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
        }
        return result;
    }

    /**
     *
     * @param {int} year - year to check
     * @param {int} month - month to check
     * @returns {int} - number of days in the month
     *                  0 if the year or month is invalid
     */
    function getDaysInMonthFromYearAndMonth(year, month) {
        let result = 0;
        year = getInt(year);
        month = getInt(month);
        if (year > 0 && month > 0) {
            result = [31, isLeapYearFromYear(year) ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][month];
        }
        return result;
    }

    /**
     *
     * @param {Date} date - date to check
     * @returns {bool} - true if the date is a leap year, false otherwise
     */
    function isLeapYear(date) {
        let result = false;
        if (date && getType(date) === 'date') {
            result = isLeapYearFromYear(date.getFullYear());
        }
        return result;
    }

    /**
     *
     * @param {Date} date - date to check
     * @returns {int} - number of days in the month
     */
    function getDaysInMonth(date) {
        let result = false;
        if (date && getType(date) === 'date') {
            result = getDaysInMonthFromYearAndMonth(date.getFullYear(), date.getMonth());
        }
        return result;
    }

    /**
     *
     * @param {Date} date - date to check
     * @param {int} months - number of months to add
     * @returns Date - new date with the months added
     */
    function addMonths(date, months) {
        let wpeErrorLogContext = 'wpe_restlet_utils-addMonths';
        let logger = { entering: wpeErrorLogContext };
        logger.parameters = { date, months };
        let result = null;
        if (date && getType(date) === 'date' && getInt(months) > 0) {
            let d = date.getDate();
            logger.d = d;
            date.setMonth(date.getMonth() + +months);
            if (date.getDate() !== d) {
                date.setDate(0);
                result = date;
            } else {
                result = date;
            }
        }
        logger.result = result;
        wpeErrorLog({
            message: 'Entering/Leaving ' + wpeErrorLogContext + ` - LOGGING`,
            location: wpeErrorLogContext,
            level: 'trace',
            data: JSON.stringify(logger, null, 2)
        });

        return result;
    }
    /**
     *
     * @param {int} customerId - The internal ID of the customer record.
     * @param {int} subscriptionId - The internal ID of the subscription record.
     * @returns [object] - The last payment transaction for the customer and subscription.
     *                  transaction.id,
     *                  custbody_wpe_stripe_payment_intent_id,
     *                  custbody_wpe_transaction_request,
     *                  transaction.foreignpaymentamountused,
     *                  transaction.foreigntotal,
     *                  void,
     *                  voided,
     *                  transactionline.createdfrom,
     *                  transactionline.subscription,
     *                  tl.subscription as tlSubscription,
     *                  tl.createdfrom
     *
     */
    function getCustomersLastPaymentForASubscription(customerId, subscriptionId) {
        let wpeErrorLogContext = 'wpe_restlet_utils-getCustomersLastPaymentForASubscription';
        let logger = { entering: wpeErrorLogContext };
        // Initialize the return value to a failure
        let result = null;
        try {
            // Validate Mandatory Parameters
            if (!isNullOrWhitespace(customerId) && !isNullOrWhitespace(subscriptionId)) {
                // Do the thing
                let sql = `select top 1
                transaction.id, custbody_wpe_stripe_payment_intent_id, custbody_wpe_transaction_request,
                transaction.foreignpaymentamountused, transaction.foreigntotal,
                void, voided,  transactionline.createdfrom, transactionline.subscription,
                tl.subscription as tlSubscription, tl.createdfrom
                from transaction
                inner join transactionline on transactionline.transaction = transaction.id
                inner join transactionline tl on tl.transaction = transactionline.createdfrom
                where abbrevtype = 'PMT'
                and transaction.entity = ${customerId}
                and transactionline.createdfrom is not null
                and tl.subscription = ${subscriptionId}
                and tl.accountinglinetype = 'DEFERREDREVENUE'
                and transaction.voided = 'F'
                order by transaction.id desc`;
                logger.sql = sql;
                result = runQuery(sql);
                logger.result = result;
                wpeErrorLog({
                    message: 'Entering/Leaving ' + wpeErrorLogContext + ' LOGGING',
                    location: wpeErrorLogContext,
                    level: 'trace',
                    data: JSON.stringify(logger, null, 2)
                });
            }
        } catch (error) {
            wpeErrorLog({
                message: `${error.message} LOGGING`,
                callStack: `${error.stack || ''}`,
                location: wpeErrorLogContext + '-Catch',
                level: 'exception',
                data: JSON.stringify(logger, null, 2)
            });
        }
        return result;
    }

    /**
     * Retrieves the ID of the current accounting period based on the system date.
     * The current accounting period is determined by checking if the system date
     * falls within the start and end dates of a posting accounting period.
     *
     * @returns {string|null} The ID of the current accounting period if found, otherwise null.
     * @throws {Error} Throws an error if no current accounting period is found.
     */
    function getCurrentAccountingPeriod() {
        let result = null;
        let logger = {};
        let wpeErrorLogContext = 'wpe_restlet_utils-getCurrentAccountingPeriod';

        try {
            let sql = `SELECT id FROM accountingPeriod
                    WHERE startdate <= sysdate
                    AND sysdate <= enddate
                    AND isposting = 'T'`;

            logger.sql = sql;

            let queryResultsObj = runQuery(sql);

            logger.queryResultsObj = queryResultsObj;

            if (queryResultsObj.length > 0) {
                result = queryResultsObj[0].id;
                logger.result = result;
            } else {
                throw new Error('No current accounting period found');
            }

            wpeErrorLog({
                message: `Entering/Leaving ${wpeErrorLogContext} - LOGGING`,
                location: wpeErrorLogContext,
                data: JSON.stringify(logger, null, 2)
            });

            return result;
        } catch (error) {
            wpeErrorLog({
                message: `${error.message} LOGGING`,
                callStack: `${error.stack || ''}`,
                location: wpeErrorLogContext + '-Catch',
                level: 'exception',
                data: JSON.stringify(logger, null, 2)
            });
        }
    }

    /**
     * Determines if a given invoice is marked as "Bad Debt".
     *
     * @param {number} invoiceId - The ID of the invoice to check.
     * @returns {boolean} Returns `true` if the invoice is a "Bad Debt" invoice, otherwise `false`.
     *
     * @throws {Error} Logs and rethrows any errors encountered during execution.
     *
     * @description
     * This function executes a SQL query to check if the specified invoice ID corresponds
     * to an invoice of type 'CustInvc' with a status of 'Bad Debt'. It logs the SQL query,
     * query results, and the final result for debugging purposes. If an error occurs, it
     * logs the error details and stack trace.
     */
    function isBadDebtInvoice(invoiceId) {
        let result = false;
        let logger = {};
        let wpeErrorLogContext = 'wpe_restlet_utils-isBadDebtInvoice';

        try {
            if (!isNullOrWhitespace(invoiceId)) {
                let sql = `SELECT 
                        CASE 
                            WHEN SUM(CASE WHEN tl.item = 5033 THEN 1 ELSE 0 END) > 0 THEN 1
                            ELSE 0
                        END AS has_matching_lines
                        FROM transaction 
                        JOIN transactionline tl ON transaction.id = tl.transaction
                        WHERE transaction.id = ${invoiceId}
                        AND tl.itemtype = 'Service'`;

                logger.sql = sql;

                let queryResultsObj = runQuery(sql);

                logger.queryResultsObj = queryResultsObj;

                if (queryResultsObj.length > 0) {
                    let hasMatchingLines = getInt(queryResultsObj[0].has_matching_lines);

                    if (hasMatchingLines > 0) {
                        result = true;
                    }
                    logger.hasMatchingLines = hasMatchingLines;
                    logger.result = result;
                }

                wpeErrorLog({
                    message: `Entering/Leaving ${wpeErrorLogContext} - LOGGING`,
                    location: wpeErrorLogContext,
                    data: JSON.stringify(logger, null, 2)
                });
            } else {
                throw new Error('Invoice ID is null or empty');
            }

            return result;
        } catch (error) {
            wpeErrorLog({
                message: `${error.message} for invoiceId ${invoiceId} LOGGING`,
                callStack: `${error.stack || ''}`,
                location: wpeErrorLogContext + '-Catch',
                level: 'exception',
                data: JSON.stringify(logger, null, 2)
            });
        }
    }

    /**
     * Truncates the input string if it exceeds the character limit.
     *
     * @param {string} input - The string to check.
     * @param {number} limit - The maximum number of characters allowed.
     * @returns {string} - The original string if within the limit, or a truncated version.
     */
    function truncateToLimit(input, limit) {
        let logger = {};
        let wpeErrorLogContext = 'wpe_restlet_utils-truncateToLimit';
        let truncatedString = '';
        try {
            logger.input = input;
            logger.limit = limit;
            if (typeof input !== 'string') {
                throw new Error('Input must be a string');
            }
            if (typeof limit !== 'number' || limit < 0) {
                logger.limitError = 'Limit must be a non-negative number. Returning the original string.';
                truncatedString = input;
            } else {
                truncatedString = input.length > limit ? input.slice(0, limit) : input;
            }
            logger.truncatedString = truncatedString;

            wpeErrorLog({
                message: `Entering/Leaving ${wpeErrorLogContext} - LOGGING`,
                location: wpeErrorLogContext,
                data: JSON.stringify(logger, null, 2)
            });
        } catch (error) {
            wpeErrorLog({
                message: `${error.message} LOGGING`,
                callStack: `${error.stack || ''}`,
                location: wpeErrorLogContext + '-Catch',
                level: 'exception',
                data: JSON.stringify(logger, null, 2)
            });
        }
        return truncatedString;
    }

    /**
     * Looks up the region from pricebook
     * @param {string} priceBookId - internal id of the pricebook
     * @returns {number|null} returns the internal id of the region if found, null otherwise
     */
    function getRegionFromPriceBook(priceBookId) {
        let result = null;
        if (!isNullOrWhitespace(priceBookId)) {
            result = runQuery(`select custrecord_wpe_pricebook_region from pricebook where id = ${priceBookId}`);
            if (result && result.length > 0) {
                result = result[0].custrecord_wpe_pricebook_region;
            }
        }
        return result;
    }

    /**
     * Retrieves the billing system ID for a customer based on their ID.
     *
     * This function executes a SQL query to fetch the `entityid` and `companyname`
     * of the customer with the specified ID. If the customer is found, it returns
     * a concatenated string of the `entityid` and `companyname`. If no customer is
     * found, an error is thrown and logged.
     *
     * @param {number} customerId - The ID of the customer to retrieve the billing system ID for.
     * @returns {string|null} The concatenated billing system ID (`entityid` + `companyname`)
     *                        if the customer is found, or `null` if an error occurs.
     * @throws {Error} Throws an error if no customer is found with the given ID.
     */
    function getCustomerBillingSystemId(customerId) {
        let wpeErrorLogContext = 'wpe_restlet_utils-getCustomerBillingSystemId';
        let logger = { customerId };
        let result = null;

        try {
            let sql = `SELECT entityid, companyname FROM customer WHERE id = ${customerId}`;
            logger.sql = sql;
            let queryResultsObj = runQuery(sql);
            logger.queryResultsObj = queryResultsObj;

            if (queryResultsObj.length > 0) {
                result = queryResultsObj[0].entityid + ' ' + queryResultsObj[0].companyname;
            } else {
                throw new Error(`No customer found with ID: ${customerId}`);
            }
            logger.result = result;

            wpeErrorLog({
                message: 'Entering/Leaving ' + wpeErrorLogContext + ' LOGGING',
                location: wpeErrorLogContext,
                level: 'trace',
                data: JSON.stringify(logger, null, 2)
            });
        } catch (error) {
            wpeErrorLog({
                message: `Exception ${error.message} LOGGING`,
                callStack: `${error.stack || ''}`,
                location: wpeErrorLogContext + '-Catch',
                level: 'exception',
                data: JSON.stringify(logger, null, 2)
            });
        }
        return result;
    }

    /**
     * Retrieves the customer ID associated with a given transaction ID.
     *
     * @param {number|string} transactionId - The ID of the transaction to retrieve the customer ID for.
     * @returns {string|null} The customer ID if found, or null if not found.
     * @throws {Error} Throws an error if the transaction ID is null, empty, or if no transaction is found with the given ID.
     */
    function getCustomerIdFromTransaction(transactionId) {
        let logger = { transactionId, wpeErrorLogContext: 'wpe_restlet_utils-getCustomerIdFromTransaction' };
        let result = null;
        try {
            if (!isNullOrWhitespace(transactionId)) {
                let sql = `SELECT entity FROM transaction WHERE id = ${transactionId}`;
                logger.sql = sql;
                let queryResultsObj = runQuery(sql);
                logger.queryResultsObj = queryResultsObj;

                if (queryResultsObj.length > 0) {
                    result = queryResultsObj[0].entity;
                } else {
                    throw new Error(`No transaction found with ID: ${transactionId}`);
                }
                logger.result = result;
            } else {
                throw new Error('Transaction ID is null or empty');
            }
            wpeErrorLog({
                message: 'Entering/Leaving ' + logger.wpeErrorLogContext + ' LOGGING',
                location: logger.wpeErrorLogContext,
                level: 'trace',
                data: JSON.stringify(logger, null, 2)
            });
        } catch (error) {
            wpeErrorLog({
                message: `Exception ${error.message} LOGGING`,
                callStack: `${error.stack || ''}`,
                location: logger.wpeErrorLogContext + '-Catch',
                level: 'exception',
                data: JSON.stringify(logger, null, 2)
            });
        }
        return result;
    }

    /**
     * Retrieves the status of a transaction based on its ID.
     *
     * @param {string} transactionId - The ID of the transaction to retrieve the status for.
     * @returns {string|null} The status of the transaction as a string, or null if not found.
     * @throws {Error} Throws an error if the transaction ID is null, empty, or if no status is found for the given transaction ID.
     */
    function getTransactionStatus(transactionId) {
        let logger = { transactionId, wpeErrorLogContext: 'wpe_restlet_utils-getTransactionStatus' };
        let result = null;
        try {
            if (!isNullOrWhitespace(transactionId)) {
                let invoiceStatusFields = search.lookupFields({
                    type: 'invoice',
                    id: transactionId,
                    columns: 'status'
                });

                logger.invoiceStatusFields = invoiceStatusFields;
                if (invoiceStatusFields && invoiceStatusFields.status) {
                    result = invoiceStatusFields.status[0].text;
                } else {
                    throw new Error(`No status found for transaction ID: ${transactionId}`);
                }
            } else {
                throw new Error('Transaction ID is null or empty');
            }

            logger.result = result;

            wpeErrorLog({
                message: 'Entering/Leaving ' + logger.wpeErrorLogContext + ' LOGGING',
                location: logger.wpeErrorLogContext,
                level: 'trace',
                data: JSON.stringify(logger, null, 2)
            });
        } catch (error) {
            wpeErrorLog({
                message: `Exception ${error.message} LOGGING`,
                callStack: `${error.stack || ''}`,
                location: logger.wpeErrorLogContext + '-Catch',
                level: 'exception',
                data: JSON.stringify(logger, null, 2)
            });
        }
        return result;
    }

    /**
     * Retrieves the transaction type for a given transaction ID.
     *
     * @param {number|string} transactionId - The ID of the transaction to retrieve the type for.
     * @returns {string|null} The transaction type in lowercase if found, otherwise null.
     * @throws {Error} Throws an error if the transaction ID is null, empty, or if no record type is found.
     */
    function getTransactionType(transactionId) {
        let logger = { transactionId, wpeErrorLogContext: 'wpe_restlet_utils-getTransactionType' };
        let result = null;
        try {
            if (!isNullOrWhitespace(transactionId)) {
                let sql = `SELECT recordtype FROM transaction WHERE id = ${transactionId}`;
                logger.sql = sql;
                let queryResultsObj = runQuery(sql);
                logger.queryResultsObj = queryResultsObj;

                if (queryResultsObj && queryResultsObj.length > 0) {
                    result = queryResultsObj[0].recordtype.toLowerCase();
                } else {
                    throw new Error(`No record type found for transaction ID: ${transactionId}`);
                }
            } else {
                throw new Error('Transaction ID is null or empty');
            }

            logger.result = result;

            wpeErrorLog({
                message: 'Entering/Leaving ' + logger.wpeErrorLogContext + ' LOGGING',
                location: logger.wpeErrorLogContext,
                level: 'trace',
                data: JSON.stringify(logger, null, 2)
            });
        } catch (error) {
            wpeErrorLog({
                message: `Exception ${error.message} LOGGING`,
                callStack: `${error.stack || ''}`,
                location: logger.wpeErrorLogContext + '-Catch',
                level: 'exception',
                data: JSON.stringify(logger, null, 2)
            });
        }
        return result;
    }

    /**
     * Retrieves the billing link for a given transaction ID.
     *
     * @param {string|number} transactionId - The ID of the transaction to retrieve the billing link for.
     * @returns {string|null} The billing link URL if found, otherwise null.
     * @throws {Error} Throws an error if the transaction ID is null, empty, or if no corresponding transaction or sales order UUID is found.
     */
    function getBillingLink(transactionId) {
        let logger = { transactionId, wpeErrorLogContext: 'wpe_restlet_utils-getBillingLink' };
        let result = null;

        try {
            if (!isNullOrWhitespace(transactionId)) {
                let sql = `SELECT custbody_wpe_so_uuid FROM transaction WHERE id = ${transactionId}`;
                logger.sql = sql;
                let queryResultsObj = runQuery(sql);
                logger.queryResultsObj = queryResultsObj;
                if (queryResultsObj && queryResultsObj.length > 0) {
                    let salesOrderUuid = queryResultsObj[0].custbody_wpe_so_uuid;
                    if (!isNullOrWhitespace(salesOrderUuid)) {
                        let config = new EsmConfig();
                        result = config.defaults.BILLING_URL + salesOrderUuid;
                    } else {
                        throw new Error(`No sales order UUID found for transaction ID: ${transactionId}`);
                    }
                } else {
                    throw new Error(`No transaction found with ID: ${transactionId}`);
                }
            } else {
                throw new Error('Transaction ID is null or empty');
            }
            wpeErrorLog({
                message: 'Entering/Leaving ' + logger.wpeErrorLogContext + ' LOGGING',
                location: logger.wpeErrorLogContext,
                level: 'trace',
                data: JSON.stringify(logger, null, 2)
            });
        } catch (error) {
            wpeErrorLog({
                message: `${error.message} for transaction ${transactionId} LOGGING`,
                callStack: `${error.stack || ''}`,
                location: logger.wpeErrorLogContext + '-Catch',
                level: 'exception',
                data: JSON.stringify(logger, null, 2)
            });
        }
        return result;
    }

    /**
     * Checks if a subscription is a zero-dollar subscription.
     *
     * @param {string} subscriptionId - The ID of the subscription to check.
     * @returns {boolean} Returns true if the subscription is zero-dollar, false otherwise.
     *
     * @throws {Error} Throws an error if the subscriptionId is invalid or if there is an issue with the database query.
     */
    function isSubscriptionZeroDollar(subscriptionId) {
        // Initialize the return value to true (assume the subscription is zero-dollar by default)
        let result = true;

        // Validate Mandatory Parameters
        if (getInt(subscriptionId) > 0) {
            // Query to check the sum of new recurring amounts for terminated change orders
            let sql = `SELECT SUM(newrecurringamount) AS newrecurringamount
                        FROM subscriptionchangeorder
                        INNER JOIN changeorderline 
                            ON subscriptionchangeorder.id = changeorderline.subscriptionchangeorder
                        WHERE subscription = ${subscriptionId}`;

            let sqlResult = runQuery(sql);

            if (sqlResult && sqlResult.length > 0) {
                let terminatedAmount = getFloat(sqlResult[0].newrecurringamount);
                // If the terminated amount is greater than 0, the subscription is not zero-dollar
                if (terminatedAmount > 0) {
                    result = false;
                }
            }
        } else {
            throw new Error(`Subscription ID ${subscriptionId} is null or empty`);
        }

        return result;
    }

    return {
        returnError: returnError,
        isNullOrWhitespace: isNullOrWhitespace,
        createSuiteletURL: createSuiteletURL,
        formatMessage: formatMessage,
        showMessage: showMessage,
        getCustomerDefaultDepartmentAndLocation: getCustomerDefaultDepartmentAndLocation,
        getToday: getToday,
        pausecomp: pausecomp,
        getInAdvancedLineCount: getInAdvancedLineCount,
        wpeLog: wpeLog,
        parse: parse,
        startsWith: startsWith,
        endsWith: endsWith,
        contains: contains,
        parseBool: parseBool,
        isObject: isObject,
        isEmpty: isEmpty,
        isDigit: isDigit,
        isCharacter: isCharacter,
        between: between,
        getFloat: getFloat,
        getCleanFloat: getCleanFloat,
        toFloat: toFloat,
        getInt: getInt,
        getCleanInt: getCleanInt,
        toInt: toInt,
        round: round,
        append: append,
        buildSearch: buildSearch,
        getProperty: getProperty,
        getSubscriptionTotalFromSubscriptionId: getSubscriptionTotalFromSubscriptionId,
        addDays: addDays,
        addHours: addHours,
        addMinutes: addMinutes,
        convertToAnnualTotal: convertToAnnualTotal,
        isNumeric: isNumeric,
        isCleanNumeric: isCleanNumeric,
        getCategoryPaymentMethods: getCategoryPaymentMethods,
        createCategoryExtentionRec: createCategoryExtentionRec,
        deleteCategoryExtentionRec: deleteCategoryExtentionRec,
        updateCategoryExtentionRec: updateCategoryExtentionRec,
        getFilesFromFileCabinet: getFilesFromFileCabinet,
        getSubFoldersFromFileCabinet: getSubFoldersFromFileCabinet,
        getSubFolderByName: getSubFolderByName,
        runSearch: runSearch,
        updateSubscriptionMRRFields: updateSubscriptionMRRFields,
        addZeros: addZeros,
        convertObjToCSV: convertObjToCSV,
        makeAnchor: makeAnchor,
        makeLink: makeLink,
        createGUID: createGUID,
        strCompare: strCompare,
        validateEntitlementMessage: validateEntitlementMessage,
        CSVToJSON: CSVToJSON,
        CSVToArray: CSVToArray,
        getSubscriptionoTotalFromPriceBook: getSubscriptionoTotalFromPriceBook,
        htmlEncodeString: htmlEncodeString,
        wpeErrorLogPromise: wpeErrorLogPromise,
        wpeErrorLog: wpeErrorLog,
        post: postToSlackChannel,
        sendSlackMessage: sendSlackMessage,
        createMrrAuditLog: createMrrAuditLog,
        getAppliedDiscountId: getAppliedDiscountId,
        getMovementReasonName: getMovementReasonName,
        getCompanyName: getCompanyName,
        getSubscriptionPlanName: getSubscriptionPlanName,
        armActive: armActive,
        formatMonthDate: formatMonthDate,
        formatCurrencyAmount: formatCurrencyAmount,
        findNonTaxableCode: findNonTaxableCode,
        stateAbbreviationToInternalId: stateAbbreviationToInternalId,
        getTaxRegNumber: getTaxRegNumber,
        isUbsCustomer: isUbsCustomer,
        validateDate: validateDate,
        isDate: isDate,
        getDeploymentIdToCopy: getDeploymentIdToCopy,
        getMonthlyTermDivisorFromInitialTerm: getMonthlyTermDivisorFromInitialTerm,
        convertPriceBookTermToSubscriptionTerm: convertPriceBookTermToSubscriptionTerm,
        getCurrencyIdByCurrencyCode: getCurrencyIdByCurrencyCode,
        getCurrencyCodeById: getCurrencyCodeById,
        getCustomerTerms: getCustomerTerms,
        isTermsCustomer: isTermsCustomer,
        isJSONString: isJSONString,
        runQuery: runQuery,
        getCurrentDateStringMonthDayYear: getCurrentDateStringMonthDayYear,
        getType: getType,
        hasProperty: hasProperty,
        JSONparser: JSONparser,
        capitalizeFirstLetter: capitalizeFirstLetter,
        sendAgencyIdToATE: sendAgencyIdToATE,
        formatDateYMD: formatDateYMD,
        getItemTypeFromSubscription: getItemTypeFromSubscription,
        cleanNumber: cleanNumber,
        replaceGlobally: replaceGlobally,
        getCurrentEnvironment: getCurrentEnvironment,
        updateSubscriptionLineMrr: updateSubscriptionLineMrr,
        calculateDiscountAmount: calculateDiscountAmount,
        formatDateDMY: formatDateDMY,
        getStaticConversionRateByCurrencyId: getStaticConversionRateByCurrencyId,
        buildMarketingBlobProductArray: buildMarketingBlobProductArray,
        moveExternalId: moveExternalId,
        convertAppliedDiscountDurationToSubTerm: convertAppliedDiscountDurationToSubTerm,
        convertSubTermToAppliedDiscountDuration: convertSubTermToAppliedDiscountDuration,
        calculateDiscountExpirationDate: calculateDiscountExpirationDate,
        getSalesOrderFromSubscription: getSalesOrderFromSubscription,
        callEventlet: callEventlet,
        getJSON: getJSON,
        formatDateWithLeadingZeros: formatDateWithLeadingZeros,
        getSubscriptionStatus: getSubscriptionStatus,
        getSubscriptionCatalogType: getSubscriptionCatalogType,
        updateAddonsTable: updateAddonsTable,
        buildHtmlTable: buildHtmlTable,
        collectAddonReccuringField: collectAddonReccuringField,
        toggleSubmit: toggleSubmit,
        getSubscriptionRecurrenceId: getSubscriptionRecurrenceId,
        retrieveLatestSubscriptionPlanFromFamily: retrieveLatestSubscriptionPlanFromFamily,
        getSubscriptionIdFromTransaction: getSubscriptionIdFromTransaction,
        updateTransactionNumber: updateTransactionNumber,
        stripeTimeStampToDate: stripeTimeStampToDate,
        getCustomerPaymentMethod: getCustomerPaymentMethod,
        getArAccountByCustomer: getArAccountByCustomer,
        retrieveSubscriptionTerms: retrieveSubscriptionTerms,
        dateToString: dateToString,
        sleep: sleep,
        centralTime: centralTime,
        centralDate: centralDate,
        calculateExpirationDateByTerm: calculateExpirationDateByTerm,
        calculateExpirationDate: calculateExpirationDate,
        isLeapYearFromYear: isLeapYearFromYear,
        getDaysInMonthFromYearAndMonth: getDaysInMonthFromYearAndMonth,
        isLeapYear: isLeapYear,
        getDaysInMonth: getDaysInMonth,
        addMonths: addMonths,
        getCustomersLastPaymentForASubscription: getCustomersLastPaymentForASubscription,
        runQueryPaged: runQueryPaged,
        getCurrentAccountingPeriod: getCurrentAccountingPeriod,
        isBadDebtInvoice: isBadDebtInvoice,
        truncateToLimit: truncateToLimit,
        getRegionFromPriceBook: getRegionFromPriceBook,
        getCustomerBillingSystemId: getCustomerBillingSystemId,
        getCustomerIdFromTransaction: getCustomerIdFromTransaction,
        getTransactionStatus: getTransactionStatus,
        getTransactionType: getTransactionType,
        getBillingLink: getBillingLink,
        isSubscriptionZeroDollar: isSubscriptionZeroDollar
    };
});
