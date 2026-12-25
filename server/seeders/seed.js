const { connectDatabase, disconnectDatabase } = require('../config/db');
const { Destination, Hotel, Activity, Transport } = require('../models');
const { destinations, hotels, activities, transports } = require('./seedData');

const upsertByKey = async (Model, docs, keyField, transform = (d) => d) => {
  let inserted = 0;
  let updated = 0;

  for (const raw of docs) {
    const doc = transform(raw);
    const result = await Model.updateOne(
      { [keyField]: doc[keyField] },
      { $set: doc },
      { upsert: true, runValidators: true }
    );

    if (result.upsertedCount > 0) {
      inserted += 1;
    } else if (result.matchedCount > 0) {
      updated += 1;
    }
  }

  return { inserted, updated };
};

const seed = async () => {
  const connected = await connectDatabase();
  if (!connected) {
    console.error(
      '[Seed] Aborted: MongoDB is not connected. Configure MONGODB_URI in server/.env first.'
    );
    process.exit(1);
  }

  try {
    // 1. Seed Destinations
    const destStats = await upsertByKey(Destination, destinations, 'slug');

    // Build slug -> ObjectId map for references
    const destDocs = await Destination.find({
      slug: { $in: destinations.map((d) => d.slug) },
    }).select('_id slug');
    const destMap = new Map(destDocs.map((d) => [d.slug, d._id]));

    const attachDestination = (item) => {
      const destId = destMap.get(item.destinationSlug);
      if (!destId) {
        throw new Error(`Missing destination reference for slug: ${item.destinationSlug}`);
      }
      return { ...item, destination: destId };
    };

    // 2. Seed Hotels (3 per destination = 15)
    const hotelStats = await upsertByKey(Hotel, hotels, 'slug', attachDestination);

    // 3. Seed Activities (5 per destination = 25)
    const activityStats = await upsertByKey(Activity, activities, 'slug', attachDestination);

    // 4. Seed Transports (flights, trains, buses = 22)
    const transportStats = await upsertByKey(Transport, transports, 'code', attachDestination);

    // Query authoritative collection counts from MongoDB
    const [destTotal, hotelTotal, activityTotal, transportTotal, flightsTotal, trainsTotal, busesTotal] =
      await Promise.all([
        Destination.countDocuments(),
        Hotel.countDocuments(),
        Activity.countDocuments(),
        Transport.countDocuments(),
        Transport.countDocuments({ type: 'flight' }),
        Transport.countDocuments({ type: 'train' }),
        Transport.countDocuments({ type: 'bus' }),
      ]);

    console.log('\n[Seed] Completed idempotent seed for ai_travel_planner:');
    console.log(`  - Destination: +${destStats.inserted} inserted, ${destStats.updated} updated (total: ${destTotal})`);
    console.log(`  - Hotel:       +${hotelStats.inserted} inserted, ${hotelStats.updated} updated (total: ${hotelTotal})`);
    console.log(`  - Activity:    +${activityStats.inserted} inserted, ${activityStats.updated} updated (total: ${activityTotal})`);
    console.log(
      `  - Transport:   +${transportStats.inserted} inserted, ${transportStats.updated} updated (total: ${transportTotal} -> ${flightsTotal} flights, ${trainsTotal} trains, ${busesTotal} buses)\n`
    );
  } catch (error) {
    console.error('[Seed] Seeding failed:', error.message);
    process.exitCode = 1;
  } finally {
    await disconnectDatabase();
  }
};

seed();
