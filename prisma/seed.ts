/**
 * Seeds the database from data/portfolio.json.
 * Safe by default: only seeds tables that are empty.
 * Run with `npm run db:seed`  (add `-- --force` to wipe & reseed content).
 */
import { PrismaClient } from "@prisma/client";
import data from "../data/portfolio.json";

const prisma = new PrismaClient();
const force = process.argv.includes("--force");

async function main() {
  if (force) {
    await prisma.$transaction([
      prisma.stat.deleteMany(),
      prisma.experience.deleteMany(),
      prisma.project.deleteMany(),
      prisma.skill.deleteMany(),
      prisma.profile.deleteMany(),
    ]);
  }

  if (!(await prisma.profile.findUnique({ where: { id: 1 } }))) {
    await prisma.profile.create({ data: { id: 1, ...data.profile } });
    console.log("✓ profile");
  }
  if ((await prisma.stat.count()) === 0) {
    await prisma.stat.createMany({
      data: data.stats.map(({ id: _id, ...s }) => s),
    });
    console.log("✓ stats");
  }
  if ((await prisma.experience.count()) === 0) {
    await prisma.experience.createMany({
      data: data.experience.map(({ id: _id, ...e }) => e),
    });
    console.log("✓ experience");
  }
  if ((await prisma.project.count()) === 0) {
    await prisma.project.createMany({
      data: data.projects.map(({ id: _id, ...p }) => p),
    });
    console.log("✓ projects");
  }
  if ((await prisma.skill.count()) === 0) {
    await prisma.skill.createMany({
      data: data.skills.map(({ id: _id, ...s }) => s),
    });
    console.log("✓ skills");
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
