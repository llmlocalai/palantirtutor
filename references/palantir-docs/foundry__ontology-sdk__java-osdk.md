<!-- source: https://www.palantir.com/docs/foundry/ontology-sdk/java-osdk/ | fetched: 2026-12-11 -->
# [](#java-osdk)Java OSDK

The examples on this page target Java OSDK 2.x and use an example `Restaurant` object and its associated actions and queries. For examples based on your Ontology, open [your application in Developer Console](/docs/foundry/developer-console/create-application/). If you are upgrading from 1.x, follow the [Java OSDK migration guide](/docs/foundry/ontology-sdk/java-osdk-migration/).

## [](#set-up-the-client)Set up the client

Use Java 21 and install the SDK package generated with the 2.x Maven generator. Follow **Start developing** in Developer Console for the dependency coordinates and repository configuration.

The following example initializes the generated client with a user token from the environment. Replace `com.example.restaurants` with the package name of your generated SDK and use your Foundry URL.

Copied!

`1 2 3 4 5 6 7 8 9 10 11 12 13 14 15`
`import com.example.restaurants.FoundryClient; import com.palantir.javaplatformsdk.core.api.Auth; import com.palantir.osdk.api.UserTokenAuth; import com.palantir.osdk.api.FoundryConnectionConfig;  Auth auth = UserTokenAuth.builder()     .token(System.getenv("FOUNDRY_TOKEN"))     .build();  FoundryClient client = FoundryClient.builder()     .auth(auth)     .connectionConfig(FoundryConnectionConfig.builder()         .foundryUri("https://example.palantirfoundry.com")         .build())     .build();`

For an application that uses OAuth client credentials, pass a `com.palantir.osdk.api.auth.ConfidentialClientAuth` to the same client builder.

## [](#example-object-type)Example object type

Property

API Name

Type

`Restaurant Id` (primary key)

`restaurantId`

String

`Restaurant Name` (title)

`restaurantName`

String

`Address`

`address`

String

`E Mail`

`eMail`

String

`Number Of Reviews`

`numberOfReviews`

Integer

`Phone Number`

`phoneNumber`

String

`Review Summary`

`reviewSummary`

String

`Date Of Opening`

`dateOfOpening`

LocalDate

## [](#load-single-restaurant)Load single `Restaurant`

Parameters:

*   primaryKey `string`: The primary key of the `Restaurant` you want to fetch Example query:

Copied!

`1`
`Restaurant result = client.ontology().objects().Restaurant().fetch("primaryKey").orElseThrow();`

Example API response:

Copied!

`1 2 3 4 5 6 7 8 9 10 11`
`{     "__rid": "ri.phonograph2-objects.main.object.00000000-0000-0000-0000-000000000000",     "__primaryKey": "Restaurant Id",     "eMail": "E Mail",     "restaurantId": "Restaurant Id",     "address": "Address",     "reviewSummary": "Review Summary",     "phoneNumber": "Phone Number",     "numberOfReviews": 123,     "restaurantName": "Restaurant Name" }`

## [](#load-a-stream-of-restaurants)Load a stream of `Restaurants`

Load a stream of objects that can be collected. This automatically loads pages of objects depending on how many objects are streamed by the user.

This endpoint leverages the underlying object syncing technology used for the object type. If `Restaurant` is backed by Object Storage v2, there is no request limit. If `Restaurant` is backed by Object Storage v1 (Phonograph), there is a limit of 10,000 results; if more than 10,000 `Restaurants` have been requested, an `ObjectsExceededLimit` error will be thrown.

Example query:

Copied!

`1`
`Stream<Restaurant> result = client.ontology().objects().Restaurant().fetchStream();`

Example API response:

Copied!

`1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17`
`{     "nextPageToken": "v1.000000000000000000000000000000000000000000000000000000000000000000000000",     "data": [         {             "__rid": "ri.phonograph2-objects.main.object.00000000-0000-0000-0000-000000000000",             "__primaryKey": "Restaurant Id",             "eMail": "E Mail",             "restaurantId": "Restaurant Id",             "address": "Address",             "reviewSummary": "Review Summary",             "phoneNumber": "Phone Number",             "numberOfReviews": 123,             "restaurantName": "Restaurant Name"         }         // ... Rest of page     ] }`

## [](#load-all-restaurants)Load all `Restaurants`

Loads all `Restaurant` Objects into a list.

This endpoint leverages the underlying object syncing technology used for the object type. If `Restaurant` is backed by Object Storage v2, there is no request limit. If `Restaurant` is backed by Object Storage v1 (Phonograph), there is a limit of 10,000 results; if more than 10,000 `Restaurants` have been requested, an `ObjectsExceededLimit` error will be thrown.

Example query:

Copied!

`1`
`List<Restaurant> result = client.ontology().objects().Restaurant().fetchStream().toList();`

Example API response:

Copied!

`1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16`
`{     "data": [         {             "__rid": "ri.phonograph2-objects.main.object.00000000-0000-0000-0000-000000000000",             "__primaryKey": "Restaurant Id",             "eMail": "E Mail",             "restaurantId": "Restaurant Id",             "address": "Address",             "reviewSummary": "Review Summary",             "phoneNumber": "Phone Number",             "numberOfReviews": 123,             "restaurantName": "Restaurant Name"         }         // ... Rest of data     ] }`

## [](#load-a-page-of-restaurants)Load a page of restaurants

Use `fetchPage()` when you want to control when the next page is loaded. Each `Page<Restaurant>` has a list of objects and an optional token for the next page.

Copied!

`1 2 3 4 5 6 7 8 9 10 11`
`RestaurantObjectSet restaurants = client.ontology().objects().Restaurant();  Page<Restaurant> firstPage = restaurants.fetchPage(     FetchPageRequest.builder().pageSize(100).build()); List<Restaurant> firstResults = firstPage.getData();  Optional<Page<Restaurant>> nextPage = firstPage.getNextPageToken().map(token ->     restaurants.fetchPage(FetchPageRequest.builder()         .pageSize(100)         .pageToken(token)         .build()));`

Keep the filters, ordering, and property selection consistent when you use a page token.

## [](#fetch-options)Fetch options

Java OSDK uses `FetchRequest` for single-object and stream options, and `FetchPageRequest` for manual pagination options.

Setting

Supported methods

Description

`FetchRequest.includeRids()`

`fetch()`, `fetchStream()`

Include the object's RID. The default value is `false`.

`FetchRequest.loadPropertySecurityMetadata()`

`fetch()`, `fetchStream()`

Include property-level security metadata. The default value is `false`.

`FetchRequest.includeAllBaseObjectProperties()`

Interface `fetchStream()`

Include all properties from the underlying concrete object type when reading an interface object set. This setting has no effect on object type queries.

`FetchPageRequest.pageSize()`

`fetchPage()`

Set the requested number of objects in the page. The default value is `1,000`.

`FetchPageRequest.pageToken()`

`fetchPage()`

Load the next page by passing the page token from the previous `Page`.

`FetchPageRequest.includeRids()`

`fetchPage()`

Include each object's RID. The default value is `false`.

`FetchPageRequest.loadPropertySecurityMetadata()`

`fetchPage()`

Include property-level security metadata. The default value is `false`.

`FetchRequest.Builder.select(...)`, `FetchPageRequest.Builder.select(...)`

`fetch()`, `fetchStream()`, `fetchPage()`

[Select properties](#select-properties) to load.

`loadOntologyDefinedDerivedProperties()` on either request

`fetch()`, `fetchStream()`, `fetchPage()`

Explicitly include or skip [ontology-defined derived properties](#load-ontology-defined-derived-properties).

For example, the following request includes the RID and property security metadata when loading one object:

Copied!

`1 2 3 4 5 6 7 8 9 10 11 12`
`FetchRequest request = FetchRequest.builder()     .includeRids(true)     .loadPropertySecurityMetadata(true)     .build();  Restaurant restaurant = client.ontology()     .objects()     .Restaurant()     .fetch("primaryKey", request)     .orElseThrow();  restaurant.$rid().ifPresent(System.out::println);`

### [](#select-properties)Select properties

Use the generated `SelectableProperty` references to load the properties your application reads. The SDK also loads the object's primary key. Other unselected properties return `Optional.empty()` from their getters.

Copied!

`1 2 3 4 5 6 7`
`FetchRequest request = FetchRequest.builder()     .select(Restaurant.SelectableProperty.restaurantName(), Restaurant.SelectableProperty.address())     .build();  Restaurant restaurant = client.ontology().objects().Restaurant()     .fetch("primaryKey", request)     .orElseThrow();`

Use the same `FetchRequest` with `fetchStream()`, or call `FetchPageRequest.builder().select(...)` for manual pagination. Interfaces provide their own generated `SelectableProperty` references.

### [](#load-ontology-defined-derived-properties)Load ontology-defined derived properties

To explicitly load [ontology-defined derived properties](/docs/foundry/ontology/derived-properties/#ontology-defined-and-runtime-defined-derived-properties), set `loadOntologyDefinedDerivedProperties(true)` on a request without property selection. For object reads, set it to `false` to omit those properties from the response. When you omit the flag, the server determines the behavior. With an explicit selection, include any derived properties your code reads in `.select(...)`.

Copied!

`1 2 3 4 5`
`FetchRequest request = FetchRequest.builder()     .loadOntologyDefinedDerivedProperties(true)     .build();  Stream<Restaurant> restaurants = client.ontology().objects().Restaurant().fetchStream(request);`

### [](#apply-property-modifiers)Apply property modifiers

Beta

Property views are in the [beta](/docs/foundry/platform-overview/development-life-cycle/#beta) phase. Enable Java beta features in **SDK settings** before generating your SDK.

For object types with [array reducers](/docs/foundry/object-link-types/property-reducers/) or [struct main fields](/docs/foundry/object-link-types/struct-main-fields/), use a generated view to read the transformed property values.

View

Effect

Return type for `Restaurant`

`mainValue()`

Extracts configured struct main values.

`Restaurant.MainValue`

`reduced()`

Applies configured array reducers.

`Restaurant.Reduced`

`reducedMainValue()`

Applies array reducers, then extracts configured struct main values.

`Restaurant.ReducedMainValue`

For example, if `Restaurant` has a `reviewHighlights` string array with a reducer that selects one value, a regular fetch returns an `Optional<List<String>>`. The reduced view returns an `Optional<String>`.

Copied!

`1 2 3 4 5 6 7`
`Restaurant.Reduced restaurant = client.ontology()     .objects()     .Restaurant()     .reduced()     .fetch("primaryKey")     .orElseThrow(); Optional<String> highlight = restaurant.reviewHighlights();`

The selected view applies to each property configured for that transformation. Use its `fetch()`, `fetchPage()`, or `fetchStream()` method to read the resulting objects.

## [](#load-ordered-results)Load ordered results

Pass a generated `OrderableProperty` to `orderBy()` with `.asc()` or `.desc()`. Chain `orderBy()` calls to sort by multiple properties. The sort order for strings is case-sensitive.

Copied!

`1 2 3 4 5`
`Stream<Restaurant> result = client.ontology()     .objects()     .Restaurant()     .orderBy(Restaurant.OrderableProperty.restaurantName().asc())     .fetchStream();`

Example API response:

Copied!

`1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18`
`{     "nextPageToken": "v1.000000000000000000000000000000000000000000000000000000000000000000000000",     "data": [         {             "__rid": "ri.phonograph2-objects.main.object.00000000-0000-0000-0000-000000000000",             "__primaryKey": "Object A",             "restaurantName": "A"             // ...Rest of properties         },         {             "__rid": "ri.phonograph2-objects.main.object.00000000-0000-0000-0000-000000000000",             "__primaryKey": "Object B",             "restaurantName": "B"             // ...Rest of properties         }         // ...Rest of page     ] }`

## [](#filtering)Filtering

Use the generated `FilterableProperty` namespace on an object or interface type to build a filter. Available operations depend on the property type. You can combine filters with Boolean expressions and chain `where()` with `orderBy()`.

This endpoint leverages the underlying object syncing technology used for the object type. If `Restaurant` is backed by Object Storage v2, there is no request limit. If `Restaurant` is backed by Object Storage v1 (Phonograph), there is a limit of 10,000 results; if more than 10,000 `Restaurants` have been requested, an `ObjectsExceededLimit` error will be thrown.

Copied!

`1 2 3 4 5 6`
`List<Restaurant> result = client.ontology()     .objects()     .Restaurant()     .where(Restaurant.FilterableProperty.restaurantName().isNull(false))     .fetchStream()     .toList();`

Example API response:

Copied!

`1 2 3 4 5 6 7 8 9 10 11 12`
`{     "nextPageToken": "v1.000000000000000000000000000000000000000000000000000000000000000000000000",     "data": [         {             "__rid": "ri.phonograph2-objects.main.object.00000000-0000-0000-0000-000000000000",             "__primaryKey": "Restaurant Id",             "restaurantName": "Restaurant Name"             // ... Rest of properties         }         // ... Rest of page     ] }`

### [](#filter-by-primary-key-or-title)Filter by primary key or title

Use `$primaryKey()` or `$title()` on `FilterableProperty` to reference the configured primary key or title where those filters are supported.

Copied!

`1 2 3 4 5`
`RestaurantObjectSet restaurants = client.ontology().objects().Restaurant(); RestaurantObjectSet matchingId =     restaurants.where(Restaurant.FilterableProperty.$primaryKey().eq("restaurantId1")); RestaurantObjectSet matchingTitle =     restaurants.where(Restaurant.FilterableProperty.$title().containsAnyTerm("cafe"));`

### [](#types-of-search-filters)Types of search filters

#### [](#starts-with)Starts with

Only applies to String properties. Searches for `Restaurants` where `restaurantName` starts with the given string (case insensitive).

Parameters:

*   field `method`: Name of the property to use (for example, restaurantName).
*   value `string`: Value to use for prefix matching against `Restaurant Name`. For example, "foo" will match "foobar" but not "barfoo".

Example query:

Copied!

`1 2 3 4`
`RestaurantObjectSet result = client.ontology()     .objects()     .Restaurant()     .where(Restaurant.FilterableProperty.restaurantName().startsWith("foo"));`

Example API response:

Copied!

`1 2 3 4 5 6 7 8 9 10 11`
`{     "nextPageToken": "v1.000000000000000000000000000000000000000000000000000000000000000000000000",     "data": [         {             "__rid": "ri.phonograph2-objects.main.object.00000000-0000-0000-0000-000000000000",             "__primaryKey": "Restaurant Id",             "restaurantName": "foobar"             // ... Rest of properties         }     ] }`

#### [](#contains-any-terms)Contains any terms

Only applies to String properties. Returns `Restaurants` where `restaurantName` contains any of the whitespace separated words (case insensitive) in any order in the provided value.

Parameters:

*   field `method`: Name of the property to use (for example, restaurantName).
*   value `string`: White-space separated set of words to match on. For example, "foo bar" will match "bar baz" but not "baz qux".

Example query:

Copied!

`1 2 3 4`
`RestaurantObjectSet result = client.ontology()     .objects()     .Restaurant()     .where(Restaurant.FilterableProperty.restaurantName().containsAnyTerm("foo bar"));`

Example API response:

Copied!

`1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16`
`{     "nextPageToken": "v1.000000000000000000000000000000000000000000000000000000000000000000000000",     "data": [         {             "__rid": "ri.phonograph2-objects.main.object.00000000-0000-0000-0000-000000000000",             "__primaryKey": "Restaurant Id",             "restaurantName": "foo bar baz"             // ... Rest of properties         },         {             "__rid": "ri.phonograph2-objects.main.object.00000000-0000-0000-0000-000000000001",             "restaurantName": "bar baz"             // ... Rest of properties         }     ] }`

#### [](#contains-all-terms)Contains all terms

Only applies to String properties. Returns `Restaurants` where `restaurantName` contains all the whitespace separated words (case insensitive) in any order in the provided value.

Parameters:

*   field `method`: Name of the property to use (for example, `restaurantName`).
*   value `string`: White-space separated set of words to match on. For example, "foo bar" will match "hello foo baz bar" but not "foo qux".

Example query:

Copied!

`1 2 3 4`
`RestaurantObjectSet result = client.ontology()     .objects()     .Restaurant()     .where(Restaurant.FilterableProperty.restaurantName().containsAllTerms("foo bar"));`

Example API response:

Copied!

`1 2 3 4 5 6 7 8 9 10 11`
`{     "nextPageToken": "v1.000000000000000000000000000000000000000000000000000000000000000000000000",     "data": [         {             "__rid": "ri.phonograph2-objects.main.object.00000000-0000-0000-0000-000000000000",             "__primaryKey": "Restaurant Id",             "restaurantName": "hello foo baz bar"             // ... Rest of properties         }     ] }`

#### [](#contains-all-terms-in-order)Contains all terms in order

Only applies to String properties. Returns `Restaurants` where `restaurantName` contains all the terms in the order provided (case insensitive), but they do have to be adjacent to each other.

Parameters:

*   field `method`: Name of the property to use (for example, `restaurantName`).
*   value `string`: White-space separated set of words to match on. For example, "foo bar" will match "hello foo bar baz" but not "bar foo qux".

Example query:

Copied!

`1 2 3 4`
`RestaurantObjectSet result = client.ontology()     .objects()     .Restaurant()     .where(Restaurant.FilterableProperty.restaurantName().containsAllTermsInOrder("foo bar"));`

Example API response:

Copied!

`1 2 3 4 5 6 7 8 9 10 11`
`{     "nextPageToken": "v1.000000000000000000000000000000000000000000000000000000000000000000000000",     "data": [         {             "__rid": "ri.phonograph2-objects.main.object.00000000-0000-0000-0000-000000000000",             "__primaryKey": "Restaurant Id",             "restaurantName": "foo bar baz"             // ... Rest of properties         }     ] }`

#### [](#range-comparison)Range comparison

Only applies to Numeric, String and DateTime properties. Returns `Restaurants` where `Restaurant.restaurantName` is less than a value.

Parameters:

*   field `method`: Name of the property to use (for example, `restaurantName`).
*   value `string`: Value to compare `Restaurant Name` to

Comparison types:

*   Less than `lt`
*   Greater than `gt`
*   Less than or equal to `lte`
*   Greater than or equal to `gte`

Example query:

Copied!

`1 2 3 4`
`RestaurantObjectSet result = client.ontology()     .objects()     .Restaurant()     .where(Restaurant.FilterableProperty.restaurantName().lt("Restaurant Name"));`

#### [](#equal-to)Equal to

Only applies to Boolean, DateTime, Numeric, and String properties. Searches for `Restaurants` where `restaurantName` equals the given value.

Parameters:

*   field `method`: Name of the property to use (for example, `restaurantName`).
*   value `string`: Value to do an equality check with `Restaurant Name`.

Example query:

Copied!

`1 2 3 4`
`RestaurantObjectSet result = client.ontology()     .objects()     .Restaurant()     .where(Restaurant.FilterableProperty.restaurantName().eq("Restaurant Name"));`

Example API response:

Copied!

`1 2 3 4 5 6 7 8 9 10 11`
`{     "nextPageToken": "v1.000000000000000000000000000000000000000000000000000000000000000000000000",     "data": [         {             "__rid": "ri.phonograph2-objects.main.object.00000000-0000-0000-0000-000000000000",             "__primaryKey": "Restaurant Id",             "restaurantName": "Restaurant Name"             // ... Rest of properties         }     ] }`

#### [](#null-check)Null check

Use `isNull(true)` to find restaurants with a missing value and `isNull(false)` to find restaurants with a value.

Parameters:

*   field `method`: Name of the property to use (for example, `restaurantName`).
*   value `boolean`: Whether `Restaurant Name` is null.

Example query:

Copied!

`1 2 3 4`
`RestaurantObjectSet result = client.ontology()     .objects()     .Restaurant()     .where(Restaurant.FilterableProperty.restaurantName().isNull(true));`

#### [](#not-filter)`Not` filter

Returns `Restaurants` where the query is not satisfied. This can be further combined with other boolean filter operations.

Parameters:

*   value `Filter`: The search query to invert.

Example query:

Copied!

`1 2 3 4 5 6 7 8`
`RestaurantObjectSet result = client.ontology()     .objects()     .Restaurant()     .where(         Restaurant.FilterableProperty.$not(             Restaurant.FilterableProperty.restaurantName().isNull(true)         )     );`

#### [](#and-filter)`And` filter

Returns `Restaurants` where all queries are satisfied. This can be further combined with other boolean filter operations.

Parameters:

*   value `Filter[]`: The set of search queries to `and` together.

Example query:

Copied!

`1 2 3 4 5 6 7 8 9`
`RestaurantObjectSet result = client.ontology()     .objects()     .Restaurant()     .where(         Restaurant.FilterableProperty.$and(             Restaurant.FilterableProperty.restaurantName().isNull(false),             Restaurant.FilterableProperty.restaurantName().eq("Restaurant Name")         )     );`

#### [](#or-filter)`Or` filter

Returns `Restaurants` where any of the specified queries are satisfied. This can be further combined with other Boolean filter operations.

Parameters:

*   value `Filter[]`: The set of search queries to `or` together.

Example query:

Copied!

`1 2 3 4 5 6 7 8 9`
`RestaurantObjectSet result = client.ontology()     .objects()     .Restaurant()     .where(         Restaurant.FilterableProperty.$or(             Restaurant.FilterableProperty.restaurantName().isNull(true),             Restaurant.FilterableProperty.restaurantName().eq("Restaurant Name")         )     );`

### [](#filter-struct-properties)Filter struct properties

For a struct property, select a field on the generated filter. For an array of structs, call `containsValue()` to match an element by one of its fields. For example, if `Restaurant` has a `locationDetails` struct and a `menuEntries` struct array, you can filter by city or by a menu entry's name.

Copied!

`1 2 3 4 5`
`RestaurantObjectSet restaurants = client.ontology().objects().Restaurant(); RestaurantObjectSet inNewYork =     restaurants.where(Restaurant.FilterableProperty.locationDetails().city().eq("New York")); RestaurantObjectSet servingSoup =     restaurants.where(Restaurant.FilterableProperty.menuEntries().containsValue().name().eq("Soup"));`

## [](#interface-object-sets)Interface object sets

Use `client.ontology().interfaces()` to query an [interface](/docs/foundry/interfaces/interface-overview/) included in your generated SDK. For example, if `Restaurant` implements `FoodVenue`, you can stream objects through the interface or narrow the set to restaurants.

Copied!

`1 2 3`
`FoodVenueObjectSet venues = client.ontology().interfaces().FoodVenue(); Stream<FoodVenue> results = venues.fetchStream(); RestaurantObjectSet restaurants = venues.narrowToType(Restaurant.class);`

### [](#subscribe-to-object-set-changes)Subscribe to object set changes

Call `subscribe()` on a generated object or interface object set. Supply a callback to handle updates as they arrive.

Copied!

`1 2 3 4`
`ObjectSetSubscription subscription = client.ontology().objects().Restaurant().subscribe(     ObjectSetSubscribeRequest.<Restaurant>builder()         .onChange(update -> handleUpdate(update.getObject()))         .build());`

The callback runs on a background thread. Use thread-safe code to handle updates and call `subscription.unsubscribe()` when your application has finished listening.

## [](#reuse-an-object-set)Reuse an object set

Use `hydrateFromObjectRids()` on a generated object or interface object set to create a set from a list of object RIDs. To reference an existing object set by its RID, use `hydrateFromObjectSetRid()` with a `com.palantir.osdk.api.objectset.ObjectSetRid`.

## [](#aggregations)Aggregations

Aggregations allow you to compute summary statistics over a set of data. They are useful for understanding patterns and insights from large datasets without having to manually analyze each individual data point. You can combine multiple aggregation operations to create more complex queries that provide deeper insights into the data.

This endpoint leverages the underlying object syncing technology used for the object type. If `Restaurant` is backed by Object Storage v2, there is no request limit. If `Restaurant` is backed by Object Storage v1 (Phonograph), there is a limit of 10,000 results; if more than 10,000 `Restaurants` have been requested, an `ObjectsExceededLimit` error will be thrown.

Use generated `AggregatableProperty` references in aggregation and grouping operations.

Parameters:

*   aggregation `Aggregation[]` (optional): Set of aggregation functions to perform. With the SDK, aggregation computations can be chained together with further searches using `.where`.
*   groupBy `GroupBy[]` (optional): A set of groupings to create for aggregation results
*   where `Filter` (optional): Filter on a particular property. The possible operations depend on the type of the property.

Example query:

Copied!

`1 2 3 4 5 6 7 8 9`
`AggregationResponse numRestaurants = client.ontology()         .objects()         .Restaurant()         .where(Restaurant.FilterableProperty.restaurantName().isNull(false))         .groupBy(GroupBy.exact(Restaurant.AggregatableProperty.restaurantName()))         .count()         .compute();  List<AggregationResponseItem> groups = numRestaurants.getData();`

`AggregationResponse` and `AggregationResponseItem` are in `com.palantir.osdk.api.aggregations`. Use `getGroup()` and `getMetrics()` to read each row. `getComputeUsage()` returns an `Optional<Double>` containing the reported compute usage in seconds.

Example API response:

```
{
    excludedItems: 0,
    data: [{
        group: {
            "restaurantName": "Restaurant Name"
        },
        metrics: [
            {
                name: "count",
                value: 100
            }
        ]
    }]
}
```

### [](#types-of-aggregations-aggregation)Types of aggregations (`Aggregation`)

#### [](#approximate-distinct)Approximate distinct

Computes an approximate number of distinct values for `restaurantName`.

Parameters:

*   field `Property`: Name of the property to use (for example, `restaurantName`).
*   name `string` (optional): Alias for the computed count. By default, this is `distinctCount`.

Example query:

Copied!

`1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18`
`Double distinctRestaurants = client.ontology()         .objects()         .Restaurant()         .approximateDistinct(Restaurant.AggregatableProperty.restaurantName())         .compute();  // This is equivalent to the above, but uses metricName as the metric name instead of the default "distinctCount"  AggregationResponse namedDistinctCount = client.ontology()         .objects()         .Restaurant()         .aggregate(             Map.of(                 "metricName",                 Aggregation.approximateDistinct(Restaurant.AggregatableProperty.restaurantName())             )         )         .compute();`

Example API response:

```
{
    excludedItems: 0,
    data: [{
        group: {},
        metrics: [
            {
                name: "distinctCount",
                value: 100
            }
        ]
    }]
}
```

#### [](#count)Count

Computes the total count of `Restaurants`.

Parameters:

*   name `string` (optional): Alias for the computed count. By default, this is `count`.

Example query:

Copied!

`1 2 3 4 5`
`Double restaurantCount = client.ontology()         .objects()         .Restaurant()         .count()         .compute();`

Example API response:

```
{
    excludedItems: 0,
    data: [{
        group: {},
        metrics: [
            {
                name: "count",
                value: 100
            }
        ]
    }]
}
```

#### [](#numeric-aggregations)Numeric aggregations

Only applies to numeric properties. Calculate the maximum, minimum, sum, or average of a numeric property for `Restaurants`.

Parameters:

*   field `NumericProperty`: Name of the property to use (for example, `numberOfReviews`).
*   name `string` (optional): An alias for the computed value.

Aggregation types:

*   Average: `avg()`
*   Maximum: `max()`
*   Minimum: `min()`
*   Sum: `sum()`

Example query:

Copied!

`1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18`
`Double avgReviewCount = client.ontology()         .objects()         .Restaurant()         .avg(Restaurant.AggregatableProperty.numberOfReviews())         .compute();  // This is equivalent to the above, but uses avgReview as the metric name instead of the default "avg"  AggregationResponse namedAverage = client.ontology()         .objects()         .Restaurant()         .aggregate(             Map.of(                 "avgReview",                 Aggregation.avg(Restaurant.AggregatableProperty.numberOfReviews())             )         )         .compute();`

Example API response:

```
{
    excludedItems: 0,
    data: [{
        group: {},
        metrics: [
            {
                name: "avg",
                value: 100
            }
        ]
    }]
}
```

### [](#types-of-group-bys-groupby)Types of group bys (`GroupBy`)

#### [](#exact-grouping)Exact grouping

Groups `Restaurants` by exact values of `restaurantName`.

Parameters:

*   field `Property`: Name of the property to use (for example, `restaurantName`).
*   maxGroupCount `integer` (optional): Maximum number of groupings of `restaurantName` to create.

Example query:

Copied!

`1 2 3 4 5 6`
`AggregationResponse groupedRestaurants = client.ontology()        .objects()        .Restaurant()        .groupBy(GroupBy.exact(Restaurant.AggregatableProperty.restaurantName()))        .count()        .compute();`

Example API response:

```
{
    excludedItems: 0,
    data: [{
        group: {
            "restaurantName": "Restaurant Name"
        },
        metrics: [
            {
                name: "count",
                value: 100
            }
        ]
    }]
}
```

#### [](#numeric-bucketing)Numeric bucketing

Groups `Restaurants` by dividing `numberOfReviews` into buckets with the specified width.

Parameters:

*   field `NumericProperty`: Name of the property to use (for example, `numberOfReviews`).
*   fixedWidth `integer` (optional): Width of each bucket to divide the selected property into.

Example query:

Copied!

`1 2 3 4 5 6`
`AggregationResponse groupedRestaurants = client.ontology()        .objects()        .Restaurant()        .groupBy(GroupBy.fixedWidth(Restaurant.AggregatableProperty.numberOfReviews(), 10))        .count()        .compute();`

Example API response:

```
{
    excludedItems: 0,
    data: [{
        group: {
            "restaurantName": "Restaurant Name"
        },
        metrics: [
            {
                name: "count",
                value: 100
            }
        ]
    }]
}
```

#### [](#range-grouping)Range grouping

Groups `Restaurants` by specified ranges of `numberOfReviews`.

Parameters:

*   field `NumericProperty | DateProperty | TimestampProperty`: Name of the property to use (for example, `numberOfReviews`).
*   ranges `AggregationRange[]` (optional): Set of ranges which have an inclusive start value and exclusive end value.

Example query:

Copied!

`1 2 3 4 5 6 7 8 9 10 11 12 13 14`
`AggregationResponse groupedRestaurants = client.ontology()     .objects()     .Restaurant()     .groupBy(         GroupBy.range(             Restaurant.AggregatableProperty.numberOfReviews(),             List.of(                 AggregationRange.of(0, 3),                 AggregationRange.of(3, 5)             )         )     )     .count()     .compute();`

Example API response:

Copied!

`1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31 32 33`
`{     "excludedItems": 0,     "data": [         {             "group": {                 "numberOfReviews": {                     "startValue": 0,                     "endValue": 3                 }             },             "metrics": [                 {                     "name": "count",                     "value": 50                 }             ]         },         {             "group": {                 "numberOfReviews": {                     "startValue": 3,                     "endValue": 5                 }             },             "metrics": [                 {                     "name": "count",                     "value": 30                 }             ]         }     ] }`

#### [](#datetime-grouping)Datetime grouping

Groups `Restaurants` by `dateOfOpening` via buckets of a specific date/time duration.

Parameters:

*   field `DateProperty | TimestampProperty`: Name of the property to use (for example, `dateOfOpening`).
*   value `integer` (optional): The number of duration units to group by.

Duration types:

*   Seconds `bySeconds()`
*   Minutes `byMinutes()`
*   Hours `byHours()`
*   Days `byDays()`
*   Weeks `byWeeks()`
*   Months `byMonths()`
*   Quarters `byQuarters()`
*   Years `byYears()`

Example query:

Copied!

`1 2 3 4 5 6`
`AggregationResponse groupedRestaurants = client.ontology()        .objects()        .Restaurant()        .groupBy(GroupBy.byDays(Restaurant.AggregatableProperty.dateOfOpening(), 10))        .count()        .compute();`

Example API response:

```
{
    excludedItems: 0,
    data: [{
        group: {
            "dateOfOpening": {
                startValue: "2024-09-25"
            }
        },
        metrics: [
            {
                name: "count",
                value: 100
            }
        ]
    }]
}
```

## [](#actions-on-the-ontology)Actions on the Ontology

Action types in the Ontology refer to predefined operations that you can perform on objects within your data model. These actions can create, modify, and delete objects in the Ontology. Action types are generated based on the Ontology and can be used within the Java OSDK to perform specific tasks on objects in the code.

### [](#parameters-for-adding-a-review-to-a-restaurant-add-review)Parameters for adding a review to a `Restaurant` (`add-review`)

Property

API Name

Type

`Restaurant Id`

`restaurantId`

String

`Review Rating`

`reviewRating`

Integer

`Review Summary`

`reviewSummary`

String

#### [](#apply-action)Apply action

Build the generated action request and pass it to `apply()`. Use `applyReturningEdits()` to include edits in the response. To check submission criteria before applying the action, call `validate()` with the same request.

Copied!

`1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16`
`AddReviewActionResponse response = client.ontology()     .actions()     .addReview()     .applyReturningEdits(         AddReviewActionRequest.builder()             .restaurantId(restaurantId)             .reviewRating(5)             .reviewSummary("It was great!")             .build()     );  if (response.getValidationResult().getValidation().getResult() == ValidationResult.VALID) {     response.getActionEdits().ifPresent(edits ->         edits.getObjectEdits().ifPresent(objectEdits ->             System.out.println(objectEdits.getModifiedObjectsCount()))); }`

Example API response:

Copied!

`1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31 32 33 34 35 36 37 38`
`{     "validation": {         "result": "VALID",         "submissionCriteria": [],         "parameters": {             "restaurantId": {                 "result": "VALID",                 "evaluatedConstraints": [],                 "required": true             },             "reviewRating": {                 "result": "VALID",                 "evaluatedConstraints": [],                 "required": true             },             "reviewSummary": {                 "result": "VALID",                 "evaluatedConstraints": [],                 "required": true             }         }     },     "edits": {         "type": "edits",         "edits": [             {                 "type": "modifyObject",                 "primaryKey": "restaurantId1",                 "objectType": "Restaurant"             }         ],         "addedObjectCount": 0,         "modifiedObjectsCount": 1,         "deletedObjectsCount": 0,         "addedLinksCount": 0,         "deletedLinksCount": 0     } }`

#### [](#apply-batch-action)Apply batch action

Pass a list of generated requests to `applyBatch()`. Use `applyBatchReturningEdits()` to include edits and read them with `getBatchActionEdits()`. The batch applies atomically. If an action fails, the entire batch fails.

Copied!

`1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24`
`AddReviewBatchActionResponse response = client.ontology()     .actions()     .addReview()     .applyBatchReturningEdits(         List.of(             AddReviewActionRequest.builder()                 .restaurantId("restaurantId1")                 .reviewRating(5)                 .reviewSummary("It was great!")                 .build(),             AddReviewActionRequest.builder()                 .restaurantId("restaurantId2")                 .reviewRating(4)                 .reviewSummary("Good food but service can improve.")                 .build()         )     );  response.getBatchActionEdits().ifPresent(edits -> {     edits.getObjectEdits().ifPresent(objectEdits ->         System.out.println(objectEdits.getModifiedObjectsCount()));     edits.getObjectTypeEdits().ifPresent(objectTypeEdits ->         System.out.println(objectTypeEdits.getEditedObjectTypes()));     });`

Example Response:

Copied!

`1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22`
`{     "edits": {         "type": "edits",         "edits": [             {                 "type": "modifyObject",                 "primaryKey": "restaurantId1",                 "objectType": "Restaurant"             },             {                 "type": "modifyObject",                 "primaryKey": "restaurantId2",                 "objectType": "Restaurant"             }         ],         "addedObjectCount": 0,         "modifiedObjectsCount": 2,         "deletedObjectsCount": 0,         "addedLinksCount": 0,         "deletedLinksCount": 0     } }`

## [](#functions)Functions

Add [functions](/docs/foundry/functions/overview/) to your Developer Console application to call them through generated Java OSDK queries. In this example, `findSimilarRestaurants` takes a restaurant ID and returns a `RestaurantObjectSet`.

### [](#parameters-for-executing-a-function-to-find-similar-restaurantsfindsimilarrestaurants)Parameters for executing a function to find similar `Restaurants`(`findSimilarRestaurants`)

Property

API Name

Type

`Restaurant Id`

`restaurantId`

String

Returns: `RestaurantObjectSet`

#### [](#apply-function)Apply function

Build the generated request, pass it to `execute()`, and read the typed result with `getReturnValue()`.

Copied!

`1 2 3 4 5 6 7 8`
`RestaurantObjectSet response = client     .ontology()     .queries()     .findSimilarRestaurants()     .execute(FindSimilarRestaurantsQueryRequest.builder()         .restaurantId("restaurantId1")         .build())     .getReturnValue();`

If a query returns an array of structs, `getReturnValue()` returns a list of generated struct values with typed accessors for their fields.

## [](#encrypted-properties)Encrypted properties

If your application has permission to decrypt a [ciphertext property](/docs/foundry/cipher/ciphertext-in-functions-and-actions/), call `decrypt()` on its `CipherText` value. For example, if `Restaurant` has an encrypted `privateNotes` property, load the restaurant and decrypt the value.

Copied!

`1 2`
`Restaurant restaurant = client.ontology().objects().Restaurant().fetch(primaryKey).orElseThrow(); String privateNotes = restaurant.privateNotes().orElseThrow().decrypt();`

## [](#media-reference-properties)Media reference properties

A [media reference](/docs/foundry/data-integration/media-sets/) points to an item in a media set. In this example, `restaurantMenu` is the media reference property for the menu associated with a `Restaurant` object.

### [](#property-for-accessing-media-on-restaurantsrestaurantmenu)Property for accessing media on `Restaurants`(`restaurantMenu`)

Property

API Name

Type

`Restaurant Menu`

`restaurantMenu`

Media

The `change-menu` action updates a restaurant's `restaurantMenu` property.

#### [](#parameters-for-changing-the-menu-of-a-restaurant-change-menu)Parameters for changing the menu of a `Restaurant` (`change-menu`)

Property

API Name

Type

`Restaurant Id`

`restaurantId`

String

`Restaurant Menu`

`restaurantMenu`

Media

#### [](#objectinterface-with-a-media-reference-property)Object/interface with a media reference property

Copied!

`1 2`
`Restaurant restaurant = client.ontology().objects().Restaurant().fetch(primaryKey).orElseThrow(); Media restaurantMenu = restaurant.restaurantMenu().orElseThrow();`

#### [](#media-reference-property-definition)Media reference property definition

Generated media reference properties return `Optional<Media>`. Use `getId()` on a `Media` value to access its `MediaReferenceId`.

#### [](#fetch-metadata)Fetch metadata

Call `fetchMetadata()` to get the item's `MediaMetadata`.

Copied!

`1`
`MediaMetadata restaurantMenuMetadata = restaurantMenu.fetchMetadata();`

#### [](#download-media)Download media

Call `openStream()` to read the media contents.

Copied!

`1 2 3`
`try (InputStream inputStream = restaurantMenu.openStream()) {     byte[] fileBytes = inputStream.readAllBytes(); }`

#### [](#upload-media)Upload media

Call `client.ontology().media().uploadMedia()` to upload a file. The returned `Media` value is temporary until an action associates it with an object. Apply that action before the upload expires.

Copied!

`1 2 3 4 5 6 7 8`
`Media media; try (InputStream inputStream = Files.newInputStream(Path.of("menu.pdf"))) {     media = client.ontology().media().uploadMedia(UploadMediaRequest.builder()         .mediaItemPath("menu.pdf")         .mediaType("application/pdf")         .inputStream(inputStream)         .build()); }`

#### [](#media-in-actions)Media in actions

Pass the uploaded `Media` value to the generated action request to associate it with the restaurant.

Copied!

`1 2 3 4 5 6 7`
`client.ontology()         .actions()         .changeMenu()         .apply(ChangeMenuActionRequest.builder()                 .restaurantId(primaryKey)                 .restaurantMenu(media)                 .build());`

You can also pass a `Media` value read from an existing object when the action accepts that media reference.

### [](#transform-media)Transform media

Call `transformAndWait()` on a `Media` value to request a transformation and wait for a stream of the result. If the menu is an image, you can rotate it 180 degrees and encode the result as a PNG.

Copied!

`1 2 3 4 5 6 7 8 9 10`
`MediaTransformation transformation = MediaTransformation.image(ImageTransformation.builder()     .addOperations(ImageOperation.rotate(RotateImageOperation.builder()         .angle(RotationAngle.DEGREE_180)         .build()))     .encoding(ImageryEncodeFormat.png(PngFormat.of()))     .build());  try (InputStream transformed = restaurantMenu.transformAndWait(transformation)) {     byte[] imageBytes = transformed.readAllBytes(); }`

### [](#media-in-queries)Media in queries

Generated queries can accept and return `Media` values. For example, a query named `previewMenu` can take a menu image and return a preview.

Copied!

`1 2 3 4 5 6 7`
`Media preview = client.ontology()     .queries()     .previewMenu()     .execute(PreviewMenuQueryRequest.builder()         .menu(restaurantMenu)         .build())     .getReturnValue();`

[←

PREVIOUSOverview

](/docs/foundry/ontology-sdk/overview/)

[

NEXTJava OSDK migration guide

→](/docs/foundry/ontology-sdk/java-osdk-migration/)

© 2026 Palantir Technologies Inc. All rights reserved.

[Cookies Statement ↗](https://www.palantir.com/cookie-statement/)[Privacy Statement ↗](https://www.palantir.com/privacy-and-security/)[Terms of Use ↗](https://www.palantir.com/terms-and-conditions/)
