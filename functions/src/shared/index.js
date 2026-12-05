"use strict";

/*
 * L'ÉTERNEL STORE — SHARED SERVICES BARREL
 *
 * Keep this export surface aligned with files that actually exist in
 * functions/src/shared. The former barrel imported several removed service
 * modules and prevented the Cloud Functions entrypoint from loading.
 */

const runtime = require("./runtime");
const serviceError = require("./service-error");
const logger = require("./logger");
const configuration = require("./configuration");
const authorization = require("./authorization");
const validation = require("./validation");
const asyncHandler = require("./async-handler");
const http = require("./http");
const requestContext = require("./request-context");

const auditService = require("./audit-service");
const backupService = require("./backup-service");
const cacheService = require("./cache-service");
const cleanupService = require("./cleanup-service");
const deadLetterService = require("./dead-letter-service");
const featureFlagService = require("./feature-flag-service");
const healthService = require("./health-service");
const idempotencyService = require("./idempotency-service");
const jobService = require("./job-service");
const lockService = require("./lock-service");
const maintenanceService = require("./maintenance-service");
const metricsService = require("./metrics-service");
const migrationService = require("./migration-service");
const notificationService = require("./notification-service");
const rateLimitService = require("./rate-limit-service");
const reconciliationService = require("./reconciliation-service");
const schedulerService = require("./scheduler-service");
const webhookService = require("./webhook-service");

module.exports = Object.freeze({
    runtime,
    serviceError,
    logger,
    configuration,
    authorization,
    validation,
    asyncHandler,
    http,
    requestContext,

    auditService,
    backupService,
    cacheService,
    cleanupService,
    deadLetterService,
    featureFlagService,
    healthService,
    idempotencyService,
    jobService,
    lockService,
    maintenanceService,
    metricsService,
    migrationService,
    notificationService,
    rateLimitService,
    reconciliationService,
    schedulerService,
    webhookService,

    getRuntime: runtime.getRuntime,
    createRuntime: runtime.createRuntime,
    resetRuntime: runtime.resetRuntime,

    ServiceError: serviceError.ServiceError,
    isServiceError: serviceError.isServiceError,
    normalizeServiceError: serviceError.normalizeServiceError,
    serializeServiceError: serviceError.serializeServiceError,
    createLogger: logger.createLogger,

    createAuditService: auditService.createAuditService,
    createBackupService: backupService.createBackupService,
    createCacheService: cacheService.createCacheService,
    createCleanupService: cleanupService.createCleanupService,
    createDeadLetterService: deadLetterService.createDeadLetterService,
    createFeatureFlagService: featureFlagService.createFeatureFlagService,
    createHealthService: healthService.createHealthService,
    createIdempotencyService: idempotencyService.createIdempotencyService,
    createJobService: jobService.createJobService,
    createLockService: lockService.createLockService,
    createMaintenanceService: maintenanceService.createMaintenanceService,
    createMetricsService: metricsService.createMetricsService,
    createMigrationService: migrationService.createMigrationService,
    createNotificationService: notificationService.createNotificationService,
    createRateLimitService: rateLimitService.createRateLimitService,
    createReconciliationService: reconciliationService.createReconciliationService,
    createSchedulerService: schedulerService.createSchedulerService,
    createWebhookService: webhookService.createWebhookService
});
