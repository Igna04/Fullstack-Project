import { PrismaClient } from "@prisma/client";
import * as fs from "fs";
import * as path from "path";
const csvParser = require("csv-parser");

const prisma = new PrismaClient();

async function main() {
  const filePath = path.join(__dirname, "../data/data_Source.csv");
  const records: any[] = [];

  await new Promise<void>((resolve, reject) => {
    fs.createReadStream(filePath)
      .pipe(csvParser())
        .on("data", (row: any) => {
            records.push({
                kode_pro: parseInt(row["kode_pro"]),
                kode_kab: parseInt(row["kode_kab"]),
                nama_wilayah: row["nama_wilayah"],
                tingkat_label: row["tingkat_label"],
                jml_rev_paud: parseInt(row["Jml_rev_paud"]),
                jml_rev_sd: parseInt(row["Jml_revi_sd"]),
                jml_rev_smp: parseInt(row["Jml_rev_smp"]),
                jml_rev_sma: parseInt(row["Jml_rev_sma"]),
                total_jml_rev_sekolah: parseInt(row["total_jml_rev_sekolah"]),
                anggaran_rev_paud: row["anggaran_rev_paud"],
                anggaran_rev_sd: row["anggaran_rev_sd"],
                anggaran_rev_smp: row["anggaran_rev_smp"],
                anggaran_rev_sma: row["anggaran_rev_sma"],
                total_anggaran_rev: row["total_anggaran_rev"],
            });
        })
      .on("end", resolve)
      .on("error", reject);
  });

  console.log(`Seeding ${records.length} records...`);

  for (const record of records) {
    await prisma.region.create({ data: record });
  }

  console.log("✅ Seeding selesai!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
