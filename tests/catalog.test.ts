import assert from "node:assert/strict";
import { test } from "node:test";
import { projectTypeForService } from "../app/contact/fields";
import { services, servicePages, specialties } from "../app/services/catalog";
import { projects } from "../app/work/projects";

test("service examples and project links resolve in both directions", () => {
  for (const service of servicePages) {
    const project = projects.find(project => project.name === service.work);
    assert.equal(project?.slug, service.work.toLowerCase());
  }
  for (const project of projects) {
    const service = servicePages.find(item => item.slug === project.serviceSlug);
    assert.equal(service?.name, project.service);
    assert.equal(service?.work, project.name);
  }
  for (const specialty of specialties) {
    assert.ok(services.some(service => service.slug === specialty.parentSlug));
  }
});

test("inquiry defaults reflect the selected service without guessing an MVP platform", () => {
  for (const service of servicePages) {
    if (service.slug !== "mvp-development") assert.ok(projectTypeForService(service.slug), service.slug);
  }
  assert.equal(projectTypeForService("mvp-development"), "");
  assert.equal(projectTypeForService("unknown"), "");
  assert.equal(projectTypeForService("saas-development"), "Web platform");
  assert.equal(projectTypeForService("booking-systems"), "Web platform");
  assert.equal(projectTypeForService("offline-first-apps"), "Mobile app");
  assert.equal(projectTypeForService("workflow-automation"), "Backend systems");
  assert.equal(projectTypeForService("product-configurators"), "Web platform");
});
