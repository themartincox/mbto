#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

/**
 * Image Replacement Script for MBTO Store
 *
 * This script:
 * 1. Copies real product images from content/images to public/images
 * 2. Updates products.json to reference the new image files
 * 3. Provides status report on replaced vs missing images
 */

console.log('🖼️  MBTO Image Replacement Script');
console.log('=====================================\n');

// Paths
const contentImagesDir = path.join(__dirname, '../content/images');
const publicImagesDir = path.join(__dirname, '../public/images');
const productsJsonPath = path.join(__dirname, '../data/products.json');

// Image mappings (what we need to replace)
const imageReplacements = {
  'bold-red-1.svg': 'bold-red-1.jpg',
  'bold-green-1.svg': 'bold-green-1.jpg',
  'bold-yellow-1.svg': 'bold-yellow-1.jpg',
  'pastel-pink-1.svg': 'pastel-pink-1.jpg',
  'pastel-baby-blue-1.svg': 'pastel-baby-blue-1.jpg',
  'pastel-cream-1.svg': 'pastel-cream-1.jpg',
  'pastel-mixed-1.svg': 'pastel-mixed-1.jpg'
};

// Check if directories exist
function ensureDirectoryExists(dirPath) {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
    console.log(`📁 Created directory: ${dirPath}`);
  }
}

// Copy images from content to public
function copyImages() {
  console.log('1️⃣  Copying images from content/images to public/images...\n');

  ensureDirectoryExists(publicImagesDir);

  let copiedCount = 0;
  let missingCount = 0;
  const missingImages = [];

  for (const [svgFile, jpgFile] of Object.entries(imageReplacements)) {
    const sourcePath = path.join(contentImagesDir, jpgFile);
    const destPath = path.join(publicImagesDir, jpgFile);

    if (fs.existsSync(sourcePath)) {
      fs.copyFileSync(sourcePath, destPath);
      console.log(`✅ Copied: ${jpgFile}`);
      copiedCount++;
    } else {
      console.log(`❌ Missing: ${jpgFile}`);
      missingImages.push(jpgFile);
      missingCount++;
    }
  }

  console.log(`\n📊 Copy Results: ${copiedCount} copied, ${missingCount} missing\n`);

  if (missingImages.length > 0) {
    console.log('📋 Missing Images:');
    missingImages.forEach(img => console.log(`   - ${img}`));
    console.log('\n💡 Please add these images to content/images/ and run the script again.\n');
  }

  return { copiedCount, missingCount, missingImages };
}

// Update products.json
function updateProductsJson(copyResults) {
  console.log('2️⃣  Updating products.json...\n');

  if (!fs.existsSync(productsJsonPath)) {
    console.log('❌ Error: products.json not found!');
    return;
  }

  // Read current products.json
  const productsData = JSON.parse(fs.readFileSync(productsJsonPath, 'utf8'));
  let updatedCount = 0;

  // Update image references
  productsData.forEach(product => {
    const currentImage = product.images[0];
    const imageName = path.basename(currentImage);

    // Check if this is an SVG that should be replaced
    if (imageReplacements[imageName]) {
      const newImageName = imageReplacements[imageName];
      const newImagePath = `/images/${newImageName}`;

      // Only update if the new image was successfully copied
      const newImageExists = fs.existsSync(path.join(publicImagesDir, newImageName));

      if (newImageExists) {
        product.images[0] = newImagePath;
        console.log(`✅ Updated ${product.id}: ${imageName} → ${newImageName}`);
        updatedCount++;
      } else {
        console.log(`⏭️  Skipped ${product.id}: ${newImageName} not available`);
      }
    } else {
      console.log(`ℹ️  Kept ${product.id}: ${imageName} (already correct)`);
    }
  });

  // Write updated products.json
  if (updatedCount > 0) {
    fs.writeFileSync(productsJsonPath, JSON.stringify(productsData, null, 2));
    console.log(`\n✅ Updated products.json with ${updatedCount} new image references`);
  } else {
    console.log('\n⏭️  No updates needed in products.json');
  }
}

// Generate optimization report
function generateOptimizationReport() {
  console.log('\n3️⃣  Generating optimization recommendations...\n');

  const imageFiles = fs.readdirSync(publicImagesDir).filter(file =>
    file.endsWith('.jpg') || file.endsWith('.jpeg') || file.endsWith('.png') || file.endsWith('.webp')
  );

  console.log('📊 Image Optimization Report:');

  imageFiles.forEach(file => {
    const filePath = path.join(publicImagesDir, file);
    const stats = fs.statSync(filePath);
    const sizeKB = Math.round(stats.size / 1024);

    let status = '✅';
    let recommendation = 'Good';

    if (sizeKB > 500) {
      status = '⚠️';
      recommendation = 'Consider compressing (target: <500KB)';
    } else if (sizeKB > 200) {
      status = '💡';
      recommendation = 'Could be optimized further';
    }

    console.log(`   ${status} ${file}: ${sizeKB}KB - ${recommendation}`);
  });
}

// Main execution
function main() {
  try {
    // Step 1: Copy images
    const copyResults = copyImages();

    // Step 2: Update products.json
    updateProductsJson(copyResults);

    // Step 3: Generate optimization report
    generateOptimizationReport();

    console.log('\n🎉 Image replacement process complete!');
    console.log('\n📝 Next Steps:');
    console.log('   1. Review the website to ensure all images display correctly');
    console.log('   2. Optimize any large images if needed');
    console.log('   3. Add any missing images and run this script again');
    console.log('   4. Test the website on different devices\n');

  } catch (error) {
    console.error('❌ Error during image replacement:', error.message);
    process.exit(1);
  }
}

// Run the script
main();
