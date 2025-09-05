-- CreateTable
CREATE TABLE "public"."Region" (
    "id" SERIAL NOT NULL,
    "kode_pro" INTEGER NOT NULL,
    "kode_kab" INTEGER NOT NULL,
    "nama_wilayah" TEXT NOT NULL,
    "tingkat_label" TEXT NOT NULL,
    "jml_rev_paud" INTEGER NOT NULL,
    "jml_rev_sd" INTEGER NOT NULL,
    "jml_rev_smp" INTEGER NOT NULL,
    "jml_rev_sma" INTEGER NOT NULL,
    "total_jml_rev_sekolah" INTEGER NOT NULL,
    "anggaran_rev_paud" TEXT NOT NULL,
    "anggaran_rev_sd" TEXT NOT NULL,
    "anggaran_rev_smp" TEXT NOT NULL,
    "anggaran_rev_sma" TEXT NOT NULL,
    "total_anggaran_rev" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Region_pkey" PRIMARY KEY ("id")
);
