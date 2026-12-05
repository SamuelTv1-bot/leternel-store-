"use strict";

/*
 * L'ÉTERNEL STORE — SHARED SERVICES
 *
 * Export only modules that exist in this directory. The previous barrel
 * imported legacy/nonexistent service files, which caused Cloud Functions
 * to fail during module initialization with MODULE_NOT_FOUND.
 */

const runtime = require("./runtime");
const serviceError = require("./service-error");
const logger = require("./logger");

const cleanupService = require("./cleanup-service");
const deadLetterService = require("./dead-letter-service");
const maintenanceService = require("./maintenance-service");
const reconciliationService = require("./reconciliation-service");
const backupService = require("./backup-service");
const migrationService = require("./migration-service");

module.exports = Object.freeze({
    runtime,
    serviceError,
    logger,

    cleanupService,
    deadLetterService,
    maintenanceService,
    reconciliationService,
    backupService,
    migrationService,

    getRuntime: runtime.getRuntime,
    createRuntime: runtime.createRuntime,
    resetRuntime: runtime.resetRuntime,

    ServiceError: serviceError.ServiceError,
    isServiceError: serviceError.isServiceError,
    normalizeServiceError: serviceError.normalizeServiceError,
    serializeServiceError: serviceError.serializeServiceError,

    createLogger: logger.createLogger,

    createCleanupService: cleanupService.createCleanupService,
    createDeadLetterService: deadLetterService.createDeadLetterService,
    createMaintenanceService: maintenanceService.createMaintenanceService,
    createReconciliationService: reconciliationService.createReconciliationService,
    createBackupService: backupService.createBackupService,
    createMigrationService: migrationService.createMigrationService
});
