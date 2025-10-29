/**
 * Client
 **/

import * as runtime from "./runtime/library.js";
import $Types = runtime.Types; // general types
import $Public = runtime.Types.Public;
import $Utils = runtime.Types.Utils;
import $Extensions = runtime.Types.Extensions;
import $Result = runtime.Types.Result;

export type PrismaPromise<T> = $Public.PrismaPromise<T>;

/**
 * Model Stocks
 *
 */
export type Stocks = $Result.DefaultSelection<Prisma.$StocksPayload>;
/**
 * Model PriceHistory
 *
 */
export type PriceHistory =
  $Result.DefaultSelection<Prisma.$PriceHistoryPayload>;
/**
 * Model userStock
 *
 */
export type userStock = $Result.DefaultSelection<Prisma.$userStockPayload>;

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more Stocks
 * const stocks = await prisma.stocks.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  U = "log" extends keyof ClientOptions
    ? ClientOptions["log"] extends Array<Prisma.LogLevel | Prisma.LogDefinition>
      ? Prisma.GetEvents<ClientOptions["log"]>
      : never
    : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>["other"] };

  /**
   * ##  Prisma Client ʲˢ
   *
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient()
   * // Fetch zero or more Stocks
   * const stocks = await prisma.stocks.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
   */

  constructor(
    optionsArg?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>,
  );
  $on<V extends U>(
    eventType: V,
    callback: (
      event: V extends "query" ? Prisma.QueryEvent : Prisma.LogEvent,
    ) => void,
  ): PrismaClient;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

  /**
   * Add a middleware
   * @deprecated since 4.16.0. For new code, prefer client extensions instead.
   * @see https://pris.ly/d/extensions
   */
  $use(cb: Prisma.Middleware): void;

  /**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${"user@email.com"};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRaw<T = unknown>(
    query: TemplateStringsArray | Prisma.Sql,
    ...values: any[]
  ): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe("UPDATE User SET cool = $1 WHERE email = $2 ;", true, "user@email.com")
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRawUnsafe<T = unknown>(
    query: string,
    ...values: any[]
  ): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${"user@email.com"};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRaw<T = unknown>(
    query: TemplateStringsArray | Prisma.Sql,
    ...values: any[]
  ): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe("SELECT * FROM User WHERE id = $1 OR email = $2;", 1, "user@email.com")
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRawUnsafe<T = unknown>(
    query: string,
    ...values: any[]
  ): Prisma.PrismaPromise<T>;

  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: "George" } }),
   *   prisma.user.create({ data: { name: "Bob" } }),
   *   prisma.user.create({ data: { name: "Alice" } }),
   * ])
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/concepts/components/prisma-client/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(
    arg: [...P],
    options?: { isolationLevel?: Prisma.TransactionIsolationLevel },
  ): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>;

  $transaction<R>(
    fn: (
      prisma: Omit<PrismaClient, runtime.ITXClientDenyList>,
    ) => $Utils.JsPromise<R>,
    options?: {
      maxWait?: number;
      timeout?: number;
      isolationLevel?: Prisma.TransactionIsolationLevel;
    },
  ): $Utils.JsPromise<R>;

  $extends: $Extensions.ExtendsHook<
    "extends",
    Prisma.TypeMapCb<ClientOptions>,
    ExtArgs,
    $Utils.Call<
      Prisma.TypeMapCb<ClientOptions>,
      {
        extArgs: ExtArgs;
      }
    >
  >;

  /**
   * `prisma.stocks`: Exposes CRUD operations for the **Stocks** model.
   * Example usage:
   * ```ts
   * // Fetch zero or more Stocks
   * const stocks = await prisma.stocks.findMany()
   * ```
   */
  get stocks(): Prisma.StocksDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.priceHistory`: Exposes CRUD operations for the **PriceHistory** model.
   * Example usage:
   * ```ts
   * // Fetch zero or more PriceHistories
   * const priceHistories = await prisma.priceHistory.findMany()
   * ```
   */
  get priceHistory(): Prisma.PriceHistoryDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.userStock`: Exposes CRUD operations for the **userStock** model.
   * Example usage:
   * ```ts
   * // Fetch zero or more userStocks
   * const userStocks = await prisma.userStock.findMany()
   * ```
   */
  get userStock(): Prisma.userStockDelegate<ExtArgs, ClientOptions>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF;

  export type PrismaPromise<T> = $Public.PrismaPromise<T>;

  /**
   * Validator
   */
  export import validator = runtime.Public.validator;

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError;
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError;
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError;
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError;
  export import PrismaClientValidationError = runtime.PrismaClientValidationError;

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag;
  export import empty = runtime.empty;
  export import join = runtime.join;
  export import raw = runtime.raw;
  export import Sql = runtime.Sql;

  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal;

  export type DecimalJsLike = runtime.DecimalJsLike;

  /**
   * Metrics
   */
  export type Metrics = runtime.Metrics;
  export type Metric<T> = runtime.Metric<T>;
  export type MetricHistogram = runtime.MetricHistogram;
  export type MetricHistogramBucket = runtime.MetricHistogramBucket;

  /**
   * Extensions
   */
  export import Extension = $Extensions.UserArgs;
  export import getExtensionContext = runtime.Extensions.getExtensionContext;
  export import Args = $Public.Args;
  export import Payload = $Public.Payload;
  export import Result = $Public.Result;
  export import Exact = $Public.Exact;

  /**
   * Prisma Client JS version: 6.11.1
   * Query Engine version: f40f79ec31188888a2e33acda0ecc8fd10a853a9
   */
  export type PrismaVersion = {
    client: string;
  };

  export const prismaVersion: PrismaVersion;

  /**
   * Utility Types
   */

  export import JsonObject = runtime.JsonObject;
  export import JsonArray = runtime.JsonArray;
  export import JsonValue = runtime.JsonValue;
  export import InputJsonObject = runtime.InputJsonObject;
  export import InputJsonArray = runtime.InputJsonArray;
  export import InputJsonValue = runtime.InputJsonValue;

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
     * Type of `Prisma.DbNull`.
     *
     * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
     *
     * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
     */
    class DbNull {
      private DbNull: never;
      private constructor();
    }

    /**
     * Type of `Prisma.JsonNull`.
     *
     * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
     *
     * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
     */
    class JsonNull {
      private JsonNull: never;
      private constructor();
    }

    /**
     * Type of `Prisma.AnyNull`.
     *
     * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
     *
     * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
     */
    class AnyNull {
      private AnyNull: never;
      private constructor();
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull;

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull;

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull;

  type SelectAndInclude = {
    select: any;
    include: any;
  };

  type SelectAndOmit = {
    select: any;
    omit: any;
  };

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> =
    T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<
    T extends (...args: any) => $Utils.JsPromise<any>,
  > = PromiseType<ReturnType<T>>;

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
    [P in K]: T[P];
  };

  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K;
  }[keyof T];

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K;
  };

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>;

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  } & (T extends SelectAndInclude
    ? "Please either choose `select` or `include`."
    : T extends SelectAndOmit
      ? "Please either choose `select` or `omit`."
      : {});

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  } & K;

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> = T extends object
    ? U extends object
      ? (Without<T, U> & U) | (Without<U, T> & T)
      : U
    : T;

  /**
   * Is T a Record?
   */
  type IsObject<T extends any> =
    T extends Array<any>
      ? False
      : T extends Date
        ? False
        : T extends Uint8Array
          ? False
          : T extends BigInt
            ? False
            : T extends object
              ? True
              : False;

  /**
   * If it"s T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T;

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O>; // With K possibilities
    }[K];

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>;

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<
    __Either<O, K>
  >;

  type _Either<O extends object, K extends Key, strict extends Boolean> = {
    1: EitherStrict<O, K>;
    0: EitherLoose<O, K>;
  }[strict];

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1,
  > = O extends unknown ? _Either<O, K, strict> : never;

  export type Union = any;

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K];
  } & {};

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never;

  export type Overwrite<O extends object, O1 extends object> = {
    [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<
    Overwrite<
      U,
      {
        [K in keyof U]-?: At<U, K>;
      }
    >
  >;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O
    ? O[K]
    : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown
    ? AtStrict<O, K>
    : never;
  export type At<
    O extends object,
    K extends Key,
    strict extends Boolean = 1,
  > = {
    1: AtStrict<O, K>;
    0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function
    ? A
    : {
        [K in keyof A]: A[K];
      } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
      ?
          | (K extends keyof O ? { [P in K]: O[P] } & O : O)
          | ({ [P in keyof O as P extends K ? P : never]-?: O[P] } & O)
      : never
  >;

  type _Strict<U, _U = U> = U extends unknown
    ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>>
    : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False;

  // /**
  // 1
  // */
  export type True = 1;

  /**
  0
  */
  export type False = 0;

  export type Not<B extends Boolean> = {
    0: 1;
    1: 0;
  }[B];

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
      ? 1
      : 0;

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >;

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0;
      1: 1;
    };
    1: {
      0: 1;
      1: 1;
    };
  }[B1][B2];

  export type Keys<U extends Union> = U extends unknown ? keyof U : never;

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;

  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object
    ? {
        [P in keyof T]: P extends keyof O ? O[P] : never;
      }
    : never;

  type FieldPaths<
    T,
    U = Omit<T, "_avg" | "_sum" | "_count" | "_min" | "_max">,
  > = IsObject<T> extends True ? U : T;

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<"OR", K>, Extends<"AND", K>>,
      Extends<"NOT", K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<
            UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never
          >
        : never
      : {} extends FieldPaths<T[K]>
        ? never
        : K;
  }[keyof T];

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never;
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>;
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T;

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<
    T,
    K extends Enumerable<keyof T> | keyof T,
  > = Prisma__Pick<T, MaybeTupleToUnion<K>>;

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}`
    ? never
    : T;

  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>;

  type FieldRefInputType<Model, FieldType> = Model extends never
    ? never
    : FieldRef<Model, FieldType>;

  export const ModelName: {
    Stocks: "Stocks";
    PriceHistory: "PriceHistory";
    userStock: "userStock";
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName];

  export type Datasources = {
    db?: Datasource;
  };

  interface TypeMapCb<ClientOptions = {}>
    extends $Utils.Fn<
      { extArgs: $Extensions.InternalArgs },
      $Utils.Record<string, any>
    > {
    returns: Prisma.TypeMap<
      this["params"]["extArgs"],
      ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}
    >;
  }

  export type TypeMap<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
    GlobalOmitOptions = {},
  > = {
    globalOmitOptions: {
      omit: GlobalOmitOptions;
    };
    meta: {
      modelProps: "stocks" | "priceHistory" | "userStock";
      txIsolationLevel: Prisma.TransactionIsolationLevel;
    };
    model: {
      Stocks: {
        payload: Prisma.$StocksPayload<ExtArgs>;
        fields: Prisma.StocksFieldRefs;
        operations: {
          findUnique: {
            args: Prisma.StocksFindUniqueArgs<ExtArgs>;
            result: $Utils.PayloadToResult<Prisma.$StocksPayload> | null;
          };
          findUniqueOrThrow: {
            args: Prisma.StocksFindUniqueOrThrowArgs<ExtArgs>;
            result: $Utils.PayloadToResult<Prisma.$StocksPayload>;
          };
          findFirst: {
            args: Prisma.StocksFindFirstArgs<ExtArgs>;
            result: $Utils.PayloadToResult<Prisma.$StocksPayload> | null;
          };
          findFirstOrThrow: {
            args: Prisma.StocksFindFirstOrThrowArgs<ExtArgs>;
            result: $Utils.PayloadToResult<Prisma.$StocksPayload>;
          };
          findMany: {
            args: Prisma.StocksFindManyArgs<ExtArgs>;
            result: $Utils.PayloadToResult<Prisma.$StocksPayload>[];
          };
          create: {
            args: Prisma.StocksCreateArgs<ExtArgs>;
            result: $Utils.PayloadToResult<Prisma.$StocksPayload>;
          };
          createMany: {
            args: Prisma.StocksCreateManyArgs<ExtArgs>;
            result: BatchPayload;
          };
          createManyAndReturn: {
            args: Prisma.StocksCreateManyAndReturnArgs<ExtArgs>;
            result: $Utils.PayloadToResult<Prisma.$StocksPayload>[];
          };
          delete: {
            args: Prisma.StocksDeleteArgs<ExtArgs>;
            result: $Utils.PayloadToResult<Prisma.$StocksPayload>;
          };
          update: {
            args: Prisma.StocksUpdateArgs<ExtArgs>;
            result: $Utils.PayloadToResult<Prisma.$StocksPayload>;
          };
          deleteMany: {
            args: Prisma.StocksDeleteManyArgs<ExtArgs>;
            result: BatchPayload;
          };
          updateMany: {
            args: Prisma.StocksUpdateManyArgs<ExtArgs>;
            result: BatchPayload;
          };
          updateManyAndReturn: {
            args: Prisma.StocksUpdateManyAndReturnArgs<ExtArgs>;
            result: $Utils.PayloadToResult<Prisma.$StocksPayload>[];
          };
          upsert: {
            args: Prisma.StocksUpsertArgs<ExtArgs>;
            result: $Utils.PayloadToResult<Prisma.$StocksPayload>;
          };
          aggregate: {
            args: Prisma.StocksAggregateArgs<ExtArgs>;
            result: $Utils.Optional<AggregateStocks>;
          };
          groupBy: {
            args: Prisma.StocksGroupByArgs<ExtArgs>;
            result: $Utils.Optional<StocksGroupByOutputType>[];
          };
          count: {
            args: Prisma.StocksCountArgs<ExtArgs>;
            result: $Utils.Optional<StocksCountAggregateOutputType> | number;
          };
        };
      };
      PriceHistory: {
        payload: Prisma.$PriceHistoryPayload<ExtArgs>;
        fields: Prisma.PriceHistoryFieldRefs;
        operations: {
          findUnique: {
            args: Prisma.PriceHistoryFindUniqueArgs<ExtArgs>;
            result: $Utils.PayloadToResult<Prisma.$PriceHistoryPayload> | null;
          };
          findUniqueOrThrow: {
            args: Prisma.PriceHistoryFindUniqueOrThrowArgs<ExtArgs>;
            result: $Utils.PayloadToResult<Prisma.$PriceHistoryPayload>;
          };
          findFirst: {
            args: Prisma.PriceHistoryFindFirstArgs<ExtArgs>;
            result: $Utils.PayloadToResult<Prisma.$PriceHistoryPayload> | null;
          };
          findFirstOrThrow: {
            args: Prisma.PriceHistoryFindFirstOrThrowArgs<ExtArgs>;
            result: $Utils.PayloadToResult<Prisma.$PriceHistoryPayload>;
          };
          findMany: {
            args: Prisma.PriceHistoryFindManyArgs<ExtArgs>;
            result: $Utils.PayloadToResult<Prisma.$PriceHistoryPayload>[];
          };
          create: {
            args: Prisma.PriceHistoryCreateArgs<ExtArgs>;
            result: $Utils.PayloadToResult<Prisma.$PriceHistoryPayload>;
          };
          createMany: {
            args: Prisma.PriceHistoryCreateManyArgs<ExtArgs>;
            result: BatchPayload;
          };
          createManyAndReturn: {
            args: Prisma.PriceHistoryCreateManyAndReturnArgs<ExtArgs>;
            result: $Utils.PayloadToResult<Prisma.$PriceHistoryPayload>[];
          };
          delete: {
            args: Prisma.PriceHistoryDeleteArgs<ExtArgs>;
            result: $Utils.PayloadToResult<Prisma.$PriceHistoryPayload>;
          };
          update: {
            args: Prisma.PriceHistoryUpdateArgs<ExtArgs>;
            result: $Utils.PayloadToResult<Prisma.$PriceHistoryPayload>;
          };
          deleteMany: {
            args: Prisma.PriceHistoryDeleteManyArgs<ExtArgs>;
            result: BatchPayload;
          };
          updateMany: {
            args: Prisma.PriceHistoryUpdateManyArgs<ExtArgs>;
            result: BatchPayload;
          };
          updateManyAndReturn: {
            args: Prisma.PriceHistoryUpdateManyAndReturnArgs<ExtArgs>;
            result: $Utils.PayloadToResult<Prisma.$PriceHistoryPayload>[];
          };
          upsert: {
            args: Prisma.PriceHistoryUpsertArgs<ExtArgs>;
            result: $Utils.PayloadToResult<Prisma.$PriceHistoryPayload>;
          };
          aggregate: {
            args: Prisma.PriceHistoryAggregateArgs<ExtArgs>;
            result: $Utils.Optional<AggregatePriceHistory>;
          };
          groupBy: {
            args: Prisma.PriceHistoryGroupByArgs<ExtArgs>;
            result: $Utils.Optional<PriceHistoryGroupByOutputType>[];
          };
          count: {
            args: Prisma.PriceHistoryCountArgs<ExtArgs>;
            result:
              | $Utils.Optional<PriceHistoryCountAggregateOutputType>
              | number;
          };
        };
      };
      userStock: {
        payload: Prisma.$userStockPayload<ExtArgs>;
        fields: Prisma.userStockFieldRefs;
        operations: {
          findUnique: {
            args: Prisma.userStockFindUniqueArgs<ExtArgs>;
            result: $Utils.PayloadToResult<Prisma.$userStockPayload> | null;
          };
          findUniqueOrThrow: {
            args: Prisma.userStockFindUniqueOrThrowArgs<ExtArgs>;
            result: $Utils.PayloadToResult<Prisma.$userStockPayload>;
          };
          findFirst: {
            args: Prisma.userStockFindFirstArgs<ExtArgs>;
            result: $Utils.PayloadToResult<Prisma.$userStockPayload> | null;
          };
          findFirstOrThrow: {
            args: Prisma.userStockFindFirstOrThrowArgs<ExtArgs>;
            result: $Utils.PayloadToResult<Prisma.$userStockPayload>;
          };
          findMany: {
            args: Prisma.userStockFindManyArgs<ExtArgs>;
            result: $Utils.PayloadToResult<Prisma.$userStockPayload>[];
          };
          create: {
            args: Prisma.userStockCreateArgs<ExtArgs>;
            result: $Utils.PayloadToResult<Prisma.$userStockPayload>;
          };
          createMany: {
            args: Prisma.userStockCreateManyArgs<ExtArgs>;
            result: BatchPayload;
          };
          createManyAndReturn: {
            args: Prisma.userStockCreateManyAndReturnArgs<ExtArgs>;
            result: $Utils.PayloadToResult<Prisma.$userStockPayload>[];
          };
          delete: {
            args: Prisma.userStockDeleteArgs<ExtArgs>;
            result: $Utils.PayloadToResult<Prisma.$userStockPayload>;
          };
          update: {
            args: Prisma.userStockUpdateArgs<ExtArgs>;
            result: $Utils.PayloadToResult<Prisma.$userStockPayload>;
          };
          deleteMany: {
            args: Prisma.userStockDeleteManyArgs<ExtArgs>;
            result: BatchPayload;
          };
          updateMany: {
            args: Prisma.userStockUpdateManyArgs<ExtArgs>;
            result: BatchPayload;
          };
          updateManyAndReturn: {
            args: Prisma.userStockUpdateManyAndReturnArgs<ExtArgs>;
            result: $Utils.PayloadToResult<Prisma.$userStockPayload>[];
          };
          upsert: {
            args: Prisma.userStockUpsertArgs<ExtArgs>;
            result: $Utils.PayloadToResult<Prisma.$userStockPayload>;
          };
          aggregate: {
            args: Prisma.userStockAggregateArgs<ExtArgs>;
            result: $Utils.Optional<AggregateuserStock>;
          };
          groupBy: {
            args: Prisma.userStockGroupByArgs<ExtArgs>;
            result: $Utils.Optional<userStockGroupByOutputType>[];
          };
          count: {
            args: Prisma.userStockCountArgs<ExtArgs>;
            result: $Utils.Optional<userStockCountAggregateOutputType> | number;
          };
        };
      };
    };
  } & {
    other: {
      payload: any;
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]];
          result: any;
        };
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]];
          result: any;
        };
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]];
          result: any;
        };
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]];
          result: any;
        };
      };
    };
  };
  export const defineExtension: $Extensions.ExtendsHook<
    "define",
    Prisma.TypeMapCb,
    $Extensions.DefaultArgs
  >;
  export type DefaultPrismaClient = PrismaClient;
  export type ErrorFormat = "pretty" | "colorless" | "minimal";
  export interface PrismaClientOptions {
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasources?: Datasources;
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasourceUrl?: string;
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat;
    /**
     * @example
     * ```
     * // Defaults to stdout
     * log: ["query", "info", "warn", "error"]
     *
     * // Emit as events
     * log: [
     *   { emit: "stdout", level: "query" },
     *   { emit: "stdout", level: "info" },
     *   { emit: "stdout", level: "warn" }
     *   { emit: "stdout", level: "error" }
     * ]
     * ```
     * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/logging#the-log-option).
     */
    log?: (LogLevel | LogDefinition)[];
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number;
      timeout?: number;
      isolationLevel?: Prisma.TransactionIsolationLevel;
    };
    /**
     * Global configuration for omitting model fields by default.
     *
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: Prisma.GlobalOmitConfig;
  }
  export type GlobalOmitConfig = {
    stocks?: StocksOmit;
    priceHistory?: PriceHistoryOmit;
    userStock?: userStockOmit;
  };

  /* Types for Logging */
  export type LogLevel = "info" | "query" | "warn" | "error";
  export type LogDefinition = {
    level: LogLevel;
    emit: "stdout" | "event";
  };

  export type GetLogType<T extends LogLevel | LogDefinition> =
    T extends LogDefinition
      ? T["emit"] extends "event"
        ? T["level"]
        : never
      : never;
  export type GetEvents<T extends any> =
    T extends Array<LogLevel | LogDefinition>
      ?
          | GetLogType<T[0]>
          | GetLogType<T[1]>
          | GetLogType<T[2]>
          | GetLogType<T[3]>
      : never;

  export type QueryEvent = {
    timestamp: Date;
    query: string;
    params: string;
    duration: number;
    target: string;
  };

  export type LogEvent = {
    timestamp: Date;
    message: string;
    target: string;
  };
  /* End Types for Logging */

  export type PrismaAction =
    | "findUnique"
    | "findUniqueOrThrow"
    | "findMany"
    | "findFirst"
    | "findFirstOrThrow"
    | "create"
    | "createMany"
    | "createManyAndReturn"
    | "update"
    | "updateMany"
    | "updateManyAndReturn"
    | "upsert"
    | "delete"
    | "deleteMany"
    | "executeRaw"
    | "queryRaw"
    | "aggregate"
    | "count"
    | "runCommandRaw"
    | "findRaw"
    | "groupBy";

  /**
   * These options are being passed into the middleware as "params"
   */
  export type MiddlewareParams = {
    model?: ModelName;
    action: PrismaAction;
    args: any;
    dataPath: string[];
    runInTransaction: boolean;
  };

  /**
   * The `T` type makes sure, that the `return proceed` is not forgotten in the middleware implementation
   */
  export type Middleware<T = any> = (
    params: MiddlewareParams,
    next: (params: MiddlewareParams) => $Utils.JsPromise<T>,
  ) => $Utils.JsPromise<T>;

  // tested in getLogLevel.test.ts
  export function getLogLevel(
    log: Array<LogLevel | LogDefinition>,
  ): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<
    Prisma.DefaultPrismaClient,
    runtime.ITXClientDenyList
  >;

  export type Datasource = {
    url?: string;
  };

  /**
   * Count Types
   */

  /**
   * Count Type StocksCountOutputType
   */

  export type StocksCountOutputType = {
    priceHistory: number;
  };

  export type StocksCountOutputTypeSelect<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    priceHistory?: boolean | StocksCountOutputTypeCountPriceHistoryArgs;
  };

  // Custom InputTypes
  /**
   * StocksCountOutputType without action
   */
  export type StocksCountOutputTypeDefaultArgs<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    /**
     * Select specific fields to fetch from the StocksCountOutputType
     */
    select?: StocksCountOutputTypeSelect<ExtArgs> | null;
  };

  /**
   * StocksCountOutputType without action
   */
  export type StocksCountOutputTypeCountPriceHistoryArgs<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    where?: PriceHistoryWhereInput;
  };

  /**
   * Models
   */

  /**
   * Model Stocks
   */

  export type AggregateStocks = {
    _count: StocksCountAggregateOutputType | null;
    _avg: StocksAvgAggregateOutputType | null;
    _sum: StocksSumAggregateOutputType | null;
    _min: StocksMinAggregateOutputType | null;
    _max: StocksMaxAggregateOutputType | null;
  };

  export type StocksAvgAggregateOutputType = {
    currentPrice: number | null;
  };

  export type StocksSumAggregateOutputType = {
    currentPrice: number | null;
  };

  export type StocksMinAggregateOutputType = {
    id: string | null;
    name: string | null;
    symbol: string | null;
    currentPrice: number | null;
    createdAt: Date | null;
  };

  export type StocksMaxAggregateOutputType = {
    id: string | null;
    name: string | null;
    symbol: string | null;
    currentPrice: number | null;
    createdAt: Date | null;
  };

  export type StocksCountAggregateOutputType = {
    id: number;
    name: number;
    symbol: number;
    currentPrice: number;
    createdAt: number;
    _all: number;
  };

  export type StocksAvgAggregateInputType = {
    currentPrice?: true;
  };

  export type StocksSumAggregateInputType = {
    currentPrice?: true;
  };

  export type StocksMinAggregateInputType = {
    id?: true;
    name?: true;
    symbol?: true;
    currentPrice?: true;
    createdAt?: true;
  };

  export type StocksMaxAggregateInputType = {
    id?: true;
    name?: true;
    symbol?: true;
    currentPrice?: true;
    createdAt?: true;
  };

  export type StocksCountAggregateInputType = {
    id?: true;
    name?: true;
    symbol?: true;
    currentPrice?: true;
    createdAt?: true;
    _all?: true;
  };

  export type StocksAggregateArgs<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    /**
     * Filter which Stocks to aggregate.
     */
    where?: StocksWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Stocks to fetch.
     */
    orderBy?: StocksOrderByWithRelationInput | StocksOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: StocksWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Stocks from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Stocks.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned Stocks
     **/
    _count?: true | StocksCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to average
     **/
    _avg?: StocksAvgAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to sum
     **/
    _sum?: StocksSumAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
     **/
    _min?: StocksMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
     **/
    _max?: StocksMaxAggregateInputType;
  };

  export type GetStocksAggregateType<T extends StocksAggregateArgs> = {
    [P in keyof T & keyof AggregateStocks]: P extends "_count" | "count"
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateStocks[P]>
      : GetScalarType<T[P], AggregateStocks[P]>;
  };

  export type StocksGroupByArgs<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    where?: StocksWhereInput;
    orderBy?:
      | StocksOrderByWithAggregationInput
      | StocksOrderByWithAggregationInput[];
    by: StocksScalarFieldEnum[] | StocksScalarFieldEnum;
    having?: StocksScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: StocksCountAggregateInputType | true;
    _avg?: StocksAvgAggregateInputType;
    _sum?: StocksSumAggregateInputType;
    _min?: StocksMinAggregateInputType;
    _max?: StocksMaxAggregateInputType;
  };

  export type StocksGroupByOutputType = {
    id: string;
    name: string;
    symbol: string;
    currentPrice: number;
    createdAt: Date;
    _count: StocksCountAggregateOutputType | null;
    _avg: StocksAvgAggregateOutputType | null;
    _sum: StocksSumAggregateOutputType | null;
    _min: StocksMinAggregateOutputType | null;
    _max: StocksMaxAggregateOutputType | null;
  };

  type GetStocksGroupByPayload<T extends StocksGroupByArgs> =
    Prisma.PrismaPromise<
      Array<
        PickEnumerable<StocksGroupByOutputType, T["by"]> & {
          [P in keyof T & keyof StocksGroupByOutputType]: P extends "_count"
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], StocksGroupByOutputType[P]>
            : GetScalarType<T[P], StocksGroupByOutputType[P]>;
        }
      >
    >;

  export type StocksSelect<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = $Extensions.GetSelect<
    {
      id?: boolean;
      name?: boolean;
      symbol?: boolean;
      currentPrice?: boolean;
      createdAt?: boolean;
      priceHistory?: boolean | Stocks$priceHistoryArgs<ExtArgs>;
      _count?: boolean | StocksCountOutputTypeDefaultArgs<ExtArgs>;
    },
    ExtArgs["result"]["stocks"]
  >;

  export type StocksSelectCreateManyAndReturn<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = $Extensions.GetSelect<
    {
      id?: boolean;
      name?: boolean;
      symbol?: boolean;
      currentPrice?: boolean;
      createdAt?: boolean;
    },
    ExtArgs["result"]["stocks"]
  >;

  export type StocksSelectUpdateManyAndReturn<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = $Extensions.GetSelect<
    {
      id?: boolean;
      name?: boolean;
      symbol?: boolean;
      currentPrice?: boolean;
      createdAt?: boolean;
    },
    ExtArgs["result"]["stocks"]
  >;

  export type StocksSelectScalar = {
    id?: boolean;
    name?: boolean;
    symbol?: boolean;
    currentPrice?: boolean;
    createdAt?: boolean;
  };

  export type StocksOmit<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = $Extensions.GetOmit<
    "id" | "name" | "symbol" | "currentPrice" | "createdAt",
    ExtArgs["result"]["stocks"]
  >;
  export type StocksInclude<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    priceHistory?: boolean | Stocks$priceHistoryArgs<ExtArgs>;
    _count?: boolean | StocksCountOutputTypeDefaultArgs<ExtArgs>;
  };
  export type StocksIncludeCreateManyAndReturn<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {};
  export type StocksIncludeUpdateManyAndReturn<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {};

  export type $StocksPayload<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    name: "Stocks";
    objects: {
      priceHistory: Prisma.$PriceHistoryPayload<ExtArgs>[];
    };
    scalars: $Extensions.GetPayloadResult<
      {
        id: string;
        name: string;
        symbol: string;
        currentPrice: number;
        createdAt: Date;
      },
      ExtArgs["result"]["stocks"]
    >;
    composites: {};
  };

  type StocksGetPayload<
    S extends boolean | null | undefined | StocksDefaultArgs,
  > = $Result.GetResult<Prisma.$StocksPayload, S>;

  type StocksCountArgs<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = Omit<StocksFindManyArgs, "select" | "include" | "distinct" | "omit"> & {
    select?: StocksCountAggregateInputType | true;
  };

  export interface StocksDelegate<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
    GlobalOmitOptions = {},
  > {
    [K: symbol]: {
      types: Prisma.TypeMap<ExtArgs>["model"]["Stocks"];
      meta: { name: "Stocks" };
    };
    /**
     * Find zero or one Stocks that matches the filter.
     * @param {StocksFindUniqueArgs} args - Arguments to find a Stocks
     * @example
     * // Get one Stocks
     * const stocks = await prisma.stocks.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends StocksFindUniqueArgs>(
      args: SelectSubset<T, StocksFindUniqueArgs<ExtArgs>>,
    ): Prisma__StocksClient<
      $Result.GetResult<
        Prisma.$StocksPayload<ExtArgs>,
        T,
        "findUnique",
        GlobalOmitOptions
      > | null,
      null,
      ExtArgs,
      GlobalOmitOptions
    >;

    /**
     * Find one Stocks that matches the filter or throw an error with `error.code="P2025"`
     * if no matches were found.
     * @param {StocksFindUniqueOrThrowArgs} args - Arguments to find a Stocks
     * @example
     * // Get one Stocks
     * const stocks = await prisma.stocks.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends StocksFindUniqueOrThrowArgs>(
      args: SelectSubset<T, StocksFindUniqueOrThrowArgs<ExtArgs>>,
    ): Prisma__StocksClient<
      $Result.GetResult<
        Prisma.$StocksPayload<ExtArgs>,
        T,
        "findUniqueOrThrow",
        GlobalOmitOptions
      >,
      never,
      ExtArgs,
      GlobalOmitOptions
    >;

    /**
     * Find the first Stocks that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StocksFindFirstArgs} args - Arguments to find a Stocks
     * @example
     * // Get one Stocks
     * const stocks = await prisma.stocks.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends StocksFindFirstArgs>(
      args?: SelectSubset<T, StocksFindFirstArgs<ExtArgs>>,
    ): Prisma__StocksClient<
      $Result.GetResult<
        Prisma.$StocksPayload<ExtArgs>,
        T,
        "findFirst",
        GlobalOmitOptions
      > | null,
      null,
      ExtArgs,
      GlobalOmitOptions
    >;

    /**
     * Find the first Stocks that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StocksFindFirstOrThrowArgs} args - Arguments to find a Stocks
     * @example
     * // Get one Stocks
     * const stocks = await prisma.stocks.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends StocksFindFirstOrThrowArgs>(
      args?: SelectSubset<T, StocksFindFirstOrThrowArgs<ExtArgs>>,
    ): Prisma__StocksClient<
      $Result.GetResult<
        Prisma.$StocksPayload<ExtArgs>,
        T,
        "findFirstOrThrow",
        GlobalOmitOptions
      >,
      never,
      ExtArgs,
      GlobalOmitOptions
    >;

    /**
     * Find zero or more Stocks that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StocksFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Stocks
     * const stocks = await prisma.stocks.findMany()
     *
     * // Get first 10 Stocks
     * const stocks = await prisma.stocks.findMany({ take: 10 })
     *
     * // Only select the `id`
     * const stocksWithIdOnly = await prisma.stocks.findMany({ select: { id: true } })
     *
     */
    findMany<T extends StocksFindManyArgs>(
      args?: SelectSubset<T, StocksFindManyArgs<ExtArgs>>,
    ): Prisma.PrismaPromise<
      $Result.GetResult<
        Prisma.$StocksPayload<ExtArgs>,
        T,
        "findMany",
        GlobalOmitOptions
      >
    >;

    /**
     * Create a Stocks.
     * @param {StocksCreateArgs} args - Arguments to create a Stocks.
     * @example
     * // Create one Stocks
     * const Stocks = await prisma.stocks.create({
     *   data: {
     *     // ... data to create a Stocks
     *   }
     * })
     *
     */
    create<T extends StocksCreateArgs>(
      args: SelectSubset<T, StocksCreateArgs<ExtArgs>>,
    ): Prisma__StocksClient<
      $Result.GetResult<
        Prisma.$StocksPayload<ExtArgs>,
        T,
        "create",
        GlobalOmitOptions
      >,
      never,
      ExtArgs,
      GlobalOmitOptions
    >;

    /**
     * Create many Stocks.
     * @param {StocksCreateManyArgs} args - Arguments to create many Stocks.
     * @example
     * // Create many Stocks
     * const stocks = await prisma.stocks.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends StocksCreateManyArgs>(
      args?: SelectSubset<T, StocksCreateManyArgs<ExtArgs>>,
    ): Prisma.PrismaPromise<BatchPayload>;

    /**
     * Create many Stocks and returns the data saved in the database.
     * @param {StocksCreateManyAndReturnArgs} args - Arguments to create many Stocks.
     * @example
     * // Create many Stocks
     * const stocks = await prisma.stocks.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many Stocks and only return the `id`
     * const stocksWithIdOnly = await prisma.stocks.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends StocksCreateManyAndReturnArgs>(
      args?: SelectSubset<T, StocksCreateManyAndReturnArgs<ExtArgs>>,
    ): Prisma.PrismaPromise<
      $Result.GetResult<
        Prisma.$StocksPayload<ExtArgs>,
        T,
        "createManyAndReturn",
        GlobalOmitOptions
      >
    >;

    /**
     * Delete a Stocks.
     * @param {StocksDeleteArgs} args - Arguments to delete one Stocks.
     * @example
     * // Delete one Stocks
     * const Stocks = await prisma.stocks.delete({
     *   where: {
     *     // ... filter to delete one Stocks
     *   }
     * })
     *
     */
    delete<T extends StocksDeleteArgs>(
      args: SelectSubset<T, StocksDeleteArgs<ExtArgs>>,
    ): Prisma__StocksClient<
      $Result.GetResult<
        Prisma.$StocksPayload<ExtArgs>,
        T,
        "delete",
        GlobalOmitOptions
      >,
      never,
      ExtArgs,
      GlobalOmitOptions
    >;

    /**
     * Update one Stocks.
     * @param {StocksUpdateArgs} args - Arguments to update one Stocks.
     * @example
     * // Update one Stocks
     * const stocks = await prisma.stocks.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends StocksUpdateArgs>(
      args: SelectSubset<T, StocksUpdateArgs<ExtArgs>>,
    ): Prisma__StocksClient<
      $Result.GetResult<
        Prisma.$StocksPayload<ExtArgs>,
        T,
        "update",
        GlobalOmitOptions
      >,
      never,
      ExtArgs,
      GlobalOmitOptions
    >;

    /**
     * Delete zero or more Stocks.
     * @param {StocksDeleteManyArgs} args - Arguments to filter Stocks to delete.
     * @example
     * // Delete a few Stocks
     * const { count } = await prisma.stocks.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends StocksDeleteManyArgs>(
      args?: SelectSubset<T, StocksDeleteManyArgs<ExtArgs>>,
    ): Prisma.PrismaPromise<BatchPayload>;

    /**
     * Update zero or more Stocks.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StocksUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Stocks
     * const stocks = await prisma.stocks.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends StocksUpdateManyArgs>(
      args: SelectSubset<T, StocksUpdateManyArgs<ExtArgs>>,
    ): Prisma.PrismaPromise<BatchPayload>;

    /**
     * Update zero or more Stocks and returns the data updated in the database.
     * @param {StocksUpdateManyAndReturnArgs} args - Arguments to update many Stocks.
     * @example
     * // Update many Stocks
     * const stocks = await prisma.stocks.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more Stocks and only return the `id`
     * const stocksWithIdOnly = await prisma.stocks.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    updateManyAndReturn<T extends StocksUpdateManyAndReturnArgs>(
      args: SelectSubset<T, StocksUpdateManyAndReturnArgs<ExtArgs>>,
    ): Prisma.PrismaPromise<
      $Result.GetResult<
        Prisma.$StocksPayload<ExtArgs>,
        T,
        "updateManyAndReturn",
        GlobalOmitOptions
      >
    >;

    /**
     * Create or update one Stocks.
     * @param {StocksUpsertArgs} args - Arguments to update or create a Stocks.
     * @example
     * // Update or create a Stocks
     * const stocks = await prisma.stocks.upsert({
     *   create: {
     *     // ... data to create a Stocks
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Stocks we want to update
     *   }
     * })
     */
    upsert<T extends StocksUpsertArgs>(
      args: SelectSubset<T, StocksUpsertArgs<ExtArgs>>,
    ): Prisma__StocksClient<
      $Result.GetResult<
        Prisma.$StocksPayload<ExtArgs>,
        T,
        "upsert",
        GlobalOmitOptions
      >,
      never,
      ExtArgs,
      GlobalOmitOptions
    >;

    /**
     * Count the number of Stocks.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StocksCountArgs} args - Arguments to filter Stocks to count.
     * @example
     * // Count the number of Stocks
     * const count = await prisma.stocks.count({
     *   where: {
     *     // ... the filter for the Stocks we want to count
     *   }
     * })
     **/
    count<T extends StocksCountArgs>(
      args?: Subset<T, StocksCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<"select", any>
        ? T["select"] extends true
          ? number
          : GetScalarType<T["select"], StocksCountAggregateOutputType>
        : number
    >;

    /**
     * Allows you to perform aggregations operations on a Stocks.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StocksAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
     **/
    aggregate<T extends StocksAggregateArgs>(
      args: Subset<T, StocksAggregateArgs>,
    ): Prisma.PrismaPromise<GetStocksAggregateType<T>>;

    /**
     * Group by Stocks.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StocksGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ["city", "createdAt"],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     *
     **/
    groupBy<
      T extends StocksGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<"skip", Keys<T>>,
        Extends<"take", Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: StocksGroupByArgs["orderBy"] }
        : { orderBy?: StocksGroupByArgs["orderBy"] },
      OrderFields extends ExcludeUnderscoreKeys<
        Keys<MaybeTupleToUnion<T["orderBy"]>>
      >,
      ByFields extends MaybeTupleToUnion<T["by"]>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T["having"]>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T["by"] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
        ? `Error: "by" must not be empty.`
        : HavingValid extends False
          ? {
              [P in HavingFields]: P extends ByFields
                ? never
                : P extends string
                  ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
                  : [
                      Error,
                      "Field ",
                      P,
                      ` in "having" needs to be provided in "by"`,
                    ];
            }[HavingFields]
          : "take" extends Keys<T>
            ? "orderBy" extends Keys<T>
              ? ByValid extends True
                ? {}
                : {
                    [P in OrderFields]: P extends ByFields
                      ? never
                      : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
                  }[OrderFields]
              : "Error: If you provide "take", you also need to provide "orderBy""
            : "skip" extends Keys<T>
              ? "orderBy" extends Keys<T>
                ? ByValid extends True
                  ? {}
                  : {
                      [P in OrderFields]: P extends ByFields
                        ? never
                        : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
                    }[OrderFields]
                : "Error: If you provide "skip", you also need to provide "orderBy""
              : ByValid extends True
                ? {}
                : {
                    [P in OrderFields]: P extends ByFields
                      ? never
                      : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
                  }[OrderFields],
    >(
      args: SubsetIntersection<T, StocksGroupByArgs, OrderByArg> & InputErrors,
    ): {} extends InputErrors
      ? GetStocksGroupByPayload<T>
      : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the Stocks model
     */
    readonly fields: StocksFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Stocks.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__StocksClient<
    T,
    Null = never,
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
    GlobalOmitOptions = {},
  > extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    priceHistory<T extends Stocks$priceHistoryArgs<ExtArgs> = {}>(
      args?: Subset<T, Stocks$priceHistoryArgs<ExtArgs>>,
    ): Prisma.PrismaPromise<
      | $Result.GetResult<
          Prisma.$PriceHistoryPayload<ExtArgs>,
          T,
          "findMany",
          GlobalOmitOptions
        >
      | Null
    >;
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(
      onfulfilled?:
        | ((value: T) => TResult1 | PromiseLike<TResult1>)
        | undefined
        | null,
      onrejected?:
        | ((reason: any) => TResult2 | PromiseLike<TResult2>)
        | undefined
        | null,
    ): $Utils.JsPromise<TResult1 | TResult2>;
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(
      onrejected?:
        | ((reason: any) => TResult | PromiseLike<TResult>)
        | undefined
        | null,
    ): $Utils.JsPromise<T | TResult>;
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>;
  }

  /**
   * Fields of the Stocks model
   */
  interface StocksFieldRefs {
    readonly id: FieldRef<"Stocks", "String">;
    readonly name: FieldRef<"Stocks", "String">;
    readonly symbol: FieldRef<"Stocks", "String">;
    readonly currentPrice: FieldRef<"Stocks", "Float">;
    readonly createdAt: FieldRef<"Stocks", "DateTime">;
  }

  // Custom InputTypes
  /**
   * Stocks findUnique
   */
  export type StocksFindUniqueArgs<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    /**
     * Select specific fields to fetch from the Stocks
     */
    select?: StocksSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Stocks
     */
    omit?: StocksOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StocksInclude<ExtArgs> | null;
    /**
     * Filter, which Stocks to fetch.
     */
    where: StocksWhereUniqueInput;
  };

  /**
   * Stocks findUniqueOrThrow
   */
  export type StocksFindUniqueOrThrowArgs<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    /**
     * Select specific fields to fetch from the Stocks
     */
    select?: StocksSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Stocks
     */
    omit?: StocksOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StocksInclude<ExtArgs> | null;
    /**
     * Filter, which Stocks to fetch.
     */
    where: StocksWhereUniqueInput;
  };

  /**
   * Stocks findFirst
   */
  export type StocksFindFirstArgs<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    /**
     * Select specific fields to fetch from the Stocks
     */
    select?: StocksSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Stocks
     */
    omit?: StocksOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StocksInclude<ExtArgs> | null;
    /**
     * Filter, which Stocks to fetch.
     */
    where?: StocksWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Stocks to fetch.
     */
    orderBy?: StocksOrderByWithRelationInput | StocksOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for Stocks.
     */
    cursor?: StocksWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Stocks from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Stocks.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of Stocks.
     */
    distinct?: StocksScalarFieldEnum | StocksScalarFieldEnum[];
  };

  /**
   * Stocks findFirstOrThrow
   */
  export type StocksFindFirstOrThrowArgs<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    /**
     * Select specific fields to fetch from the Stocks
     */
    select?: StocksSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Stocks
     */
    omit?: StocksOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StocksInclude<ExtArgs> | null;
    /**
     * Filter, which Stocks to fetch.
     */
    where?: StocksWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Stocks to fetch.
     */
    orderBy?: StocksOrderByWithRelationInput | StocksOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for Stocks.
     */
    cursor?: StocksWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Stocks from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Stocks.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of Stocks.
     */
    distinct?: StocksScalarFieldEnum | StocksScalarFieldEnum[];
  };

  /**
   * Stocks findMany
   */
  export type StocksFindManyArgs<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    /**
     * Select specific fields to fetch from the Stocks
     */
    select?: StocksSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Stocks
     */
    omit?: StocksOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StocksInclude<ExtArgs> | null;
    /**
     * Filter, which Stocks to fetch.
     */
    where?: StocksWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Stocks to fetch.
     */
    orderBy?: StocksOrderByWithRelationInput | StocksOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing Stocks.
     */
    cursor?: StocksWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Stocks from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Stocks.
     */
    skip?: number;
    distinct?: StocksScalarFieldEnum | StocksScalarFieldEnum[];
  };

  /**
   * Stocks create
   */
  export type StocksCreateArgs<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    /**
     * Select specific fields to fetch from the Stocks
     */
    select?: StocksSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Stocks
     */
    omit?: StocksOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StocksInclude<ExtArgs> | null;
    /**
     * The data needed to create a Stocks.
     */
    data: XOR<StocksCreateInput, StocksUncheckedCreateInput>;
  };

  /**
   * Stocks createMany
   */
  export type StocksCreateManyArgs<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    /**
     * The data used to create many Stocks.
     */
    data: StocksCreateManyInput | StocksCreateManyInput[];
    skipDuplicates?: boolean;
  };

  /**
   * Stocks createManyAndReturn
   */
  export type StocksCreateManyAndReturnArgs<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    /**
     * Select specific fields to fetch from the Stocks
     */
    select?: StocksSelectCreateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the Stocks
     */
    omit?: StocksOmit<ExtArgs> | null;
    /**
     * The data used to create many Stocks.
     */
    data: StocksCreateManyInput | StocksCreateManyInput[];
    skipDuplicates?: boolean;
  };

  /**
   * Stocks update
   */
  export type StocksUpdateArgs<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    /**
     * Select specific fields to fetch from the Stocks
     */
    select?: StocksSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Stocks
     */
    omit?: StocksOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StocksInclude<ExtArgs> | null;
    /**
     * The data needed to update a Stocks.
     */
    data: XOR<StocksUpdateInput, StocksUncheckedUpdateInput>;
    /**
     * Choose, which Stocks to update.
     */
    where: StocksWhereUniqueInput;
  };

  /**
   * Stocks updateMany
   */
  export type StocksUpdateManyArgs<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    /**
     * The data used to update Stocks.
     */
    data: XOR<StocksUpdateManyMutationInput, StocksUncheckedUpdateManyInput>;
    /**
     * Filter which Stocks to update
     */
    where?: StocksWhereInput;
    /**
     * Limit how many Stocks to update.
     */
    limit?: number;
  };

  /**
   * Stocks updateManyAndReturn
   */
  export type StocksUpdateManyAndReturnArgs<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    /**
     * Select specific fields to fetch from the Stocks
     */
    select?: StocksSelectUpdateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the Stocks
     */
    omit?: StocksOmit<ExtArgs> | null;
    /**
     * The data used to update Stocks.
     */
    data: XOR<StocksUpdateManyMutationInput, StocksUncheckedUpdateManyInput>;
    /**
     * Filter which Stocks to update
     */
    where?: StocksWhereInput;
    /**
     * Limit how many Stocks to update.
     */
    limit?: number;
  };

  /**
   * Stocks upsert
   */
  export type StocksUpsertArgs<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    /**
     * Select specific fields to fetch from the Stocks
     */
    select?: StocksSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Stocks
     */
    omit?: StocksOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StocksInclude<ExtArgs> | null;
    /**
     * The filter to search for the Stocks to update in case it exists.
     */
    where: StocksWhereUniqueInput;
    /**
     * In case the Stocks found by the `where` argument doesn"t exist, create a new Stocks with this data.
     */
    create: XOR<StocksCreateInput, StocksUncheckedCreateInput>;
    /**
     * In case the Stocks was found with the provided `where` argument, update it with this data.
     */
    update: XOR<StocksUpdateInput, StocksUncheckedUpdateInput>;
  };

  /**
   * Stocks delete
   */
  export type StocksDeleteArgs<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    /**
     * Select specific fields to fetch from the Stocks
     */
    select?: StocksSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Stocks
     */
    omit?: StocksOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StocksInclude<ExtArgs> | null;
    /**
     * Filter which Stocks to delete.
     */
    where: StocksWhereUniqueInput;
  };

  /**
   * Stocks deleteMany
   */
  export type StocksDeleteManyArgs<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    /**
     * Filter which Stocks to delete
     */
    where?: StocksWhereInput;
    /**
     * Limit how many Stocks to delete.
     */
    limit?: number;
  };

  /**
   * Stocks.priceHistory
   */
  export type Stocks$priceHistoryArgs<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    /**
     * Select specific fields to fetch from the PriceHistory
     */
    select?: PriceHistorySelect<ExtArgs> | null;
    /**
     * Omit specific fields from the PriceHistory
     */
    omit?: PriceHistoryOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PriceHistoryInclude<ExtArgs> | null;
    where?: PriceHistoryWhereInput;
    orderBy?:
      | PriceHistoryOrderByWithRelationInput
      | PriceHistoryOrderByWithRelationInput[];
    cursor?: PriceHistoryWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: PriceHistoryScalarFieldEnum | PriceHistoryScalarFieldEnum[];
  };

  /**
   * Stocks without action
   */
  export type StocksDefaultArgs<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    /**
     * Select specific fields to fetch from the Stocks
     */
    select?: StocksSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Stocks
     */
    omit?: StocksOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StocksInclude<ExtArgs> | null;
  };

  /**
   * Model PriceHistory
   */

  export type AggregatePriceHistory = {
    _count: PriceHistoryCountAggregateOutputType | null;
    _avg: PriceHistoryAvgAggregateOutputType | null;
    _sum: PriceHistorySumAggregateOutputType | null;
    _min: PriceHistoryMinAggregateOutputType | null;
    _max: PriceHistoryMaxAggregateOutputType | null;
  };

  export type PriceHistoryAvgAggregateOutputType = {
    price: number | null;
  };

  export type PriceHistorySumAggregateOutputType = {
    price: number | null;
  };

  export type PriceHistoryMinAggregateOutputType = {
    id: string | null;
    stockId: string | null;
    date: Date | null;
    price: number | null;
  };

  export type PriceHistoryMaxAggregateOutputType = {
    id: string | null;
    stockId: string | null;
    date: Date | null;
    price: number | null;
  };

  export type PriceHistoryCountAggregateOutputType = {
    id: number;
    stockId: number;
    date: number;
    price: number;
    _all: number;
  };

  export type PriceHistoryAvgAggregateInputType = {
    price?: true;
  };

  export type PriceHistorySumAggregateInputType = {
    price?: true;
  };

  export type PriceHistoryMinAggregateInputType = {
    id?: true;
    stockId?: true;
    date?: true;
    price?: true;
  };

  export type PriceHistoryMaxAggregateInputType = {
    id?: true;
    stockId?: true;
    date?: true;
    price?: true;
  };

  export type PriceHistoryCountAggregateInputType = {
    id?: true;
    stockId?: true;
    date?: true;
    price?: true;
    _all?: true;
  };

  export type PriceHistoryAggregateArgs<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    /**
     * Filter which PriceHistory to aggregate.
     */
    where?: PriceHistoryWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of PriceHistories to fetch.
     */
    orderBy?:
      | PriceHistoryOrderByWithRelationInput
      | PriceHistoryOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: PriceHistoryWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` PriceHistories from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` PriceHistories.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned PriceHistories
     **/
    _count?: true | PriceHistoryCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to average
     **/
    _avg?: PriceHistoryAvgAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to sum
     **/
    _sum?: PriceHistorySumAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
     **/
    _min?: PriceHistoryMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
     **/
    _max?: PriceHistoryMaxAggregateInputType;
  };

  export type GetPriceHistoryAggregateType<
    T extends PriceHistoryAggregateArgs,
  > = {
    [P in keyof T & keyof AggregatePriceHistory]: P extends "_count" | "count"
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregatePriceHistory[P]>
      : GetScalarType<T[P], AggregatePriceHistory[P]>;
  };

  export type PriceHistoryGroupByArgs<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    where?: PriceHistoryWhereInput;
    orderBy?:
      | PriceHistoryOrderByWithAggregationInput
      | PriceHistoryOrderByWithAggregationInput[];
    by: PriceHistoryScalarFieldEnum[] | PriceHistoryScalarFieldEnum;
    having?: PriceHistoryScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: PriceHistoryCountAggregateInputType | true;
    _avg?: PriceHistoryAvgAggregateInputType;
    _sum?: PriceHistorySumAggregateInputType;
    _min?: PriceHistoryMinAggregateInputType;
    _max?: PriceHistoryMaxAggregateInputType;
  };

  export type PriceHistoryGroupByOutputType = {
    id: string;
    stockId: string;
    date: Date;
    price: number;
    _count: PriceHistoryCountAggregateOutputType | null;
    _avg: PriceHistoryAvgAggregateOutputType | null;
    _sum: PriceHistorySumAggregateOutputType | null;
    _min: PriceHistoryMinAggregateOutputType | null;
    _max: PriceHistoryMaxAggregateOutputType | null;
  };

  type GetPriceHistoryGroupByPayload<T extends PriceHistoryGroupByArgs> =
    Prisma.PrismaPromise<
      Array<
        PickEnumerable<PriceHistoryGroupByOutputType, T["by"]> & {
          [P in keyof T &
            keyof PriceHistoryGroupByOutputType]: P extends "_count"
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], PriceHistoryGroupByOutputType[P]>
            : GetScalarType<T[P], PriceHistoryGroupByOutputType[P]>;
        }
      >
    >;

  export type PriceHistorySelect<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = $Extensions.GetSelect<
    {
      id?: boolean;
      stockId?: boolean;
      date?: boolean;
      price?: boolean;
      stock?: boolean | StocksDefaultArgs<ExtArgs>;
    },
    ExtArgs["result"]["priceHistory"]
  >;

  export type PriceHistorySelectCreateManyAndReturn<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = $Extensions.GetSelect<
    {
      id?: boolean;
      stockId?: boolean;
      date?: boolean;
      price?: boolean;
      stock?: boolean | StocksDefaultArgs<ExtArgs>;
    },
    ExtArgs["result"]["priceHistory"]
  >;

  export type PriceHistorySelectUpdateManyAndReturn<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = $Extensions.GetSelect<
    {
      id?: boolean;
      stockId?: boolean;
      date?: boolean;
      price?: boolean;
      stock?: boolean | StocksDefaultArgs<ExtArgs>;
    },
    ExtArgs["result"]["priceHistory"]
  >;

  export type PriceHistorySelectScalar = {
    id?: boolean;
    stockId?: boolean;
    date?: boolean;
    price?: boolean;
  };

  export type PriceHistoryOmit<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = $Extensions.GetOmit<
    "id" | "stockId" | "date" | "price",
    ExtArgs["result"]["priceHistory"]
  >;
  export type PriceHistoryInclude<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    stock?: boolean | StocksDefaultArgs<ExtArgs>;
  };
  export type PriceHistoryIncludeCreateManyAndReturn<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    stock?: boolean | StocksDefaultArgs<ExtArgs>;
  };
  export type PriceHistoryIncludeUpdateManyAndReturn<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    stock?: boolean | StocksDefaultArgs<ExtArgs>;
  };

  export type $PriceHistoryPayload<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    name: "PriceHistory";
    objects: {
      stock: Prisma.$StocksPayload<ExtArgs>;
    };
    scalars: $Extensions.GetPayloadResult<
      {
        id: string;
        stockId: string;
        date: Date;
        price: number;
      },
      ExtArgs["result"]["priceHistory"]
    >;
    composites: {};
  };

  type PriceHistoryGetPayload<
    S extends boolean | null | undefined | PriceHistoryDefaultArgs,
  > = $Result.GetResult<Prisma.$PriceHistoryPayload, S>;

  type PriceHistoryCountArgs<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = Omit<
    PriceHistoryFindManyArgs,
    "select" | "include" | "distinct" | "omit"
  > & {
    select?: PriceHistoryCountAggregateInputType | true;
  };

  export interface PriceHistoryDelegate<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
    GlobalOmitOptions = {},
  > {
    [K: symbol]: {
      types: Prisma.TypeMap<ExtArgs>["model"]["PriceHistory"];
      meta: { name: "PriceHistory" };
    };
    /**
     * Find zero or one PriceHistory that matches the filter.
     * @param {PriceHistoryFindUniqueArgs} args - Arguments to find a PriceHistory
     * @example
     * // Get one PriceHistory
     * const priceHistory = await prisma.priceHistory.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends PriceHistoryFindUniqueArgs>(
      args: SelectSubset<T, PriceHistoryFindUniqueArgs<ExtArgs>>,
    ): Prisma__PriceHistoryClient<
      $Result.GetResult<
        Prisma.$PriceHistoryPayload<ExtArgs>,
        T,
        "findUnique",
        GlobalOmitOptions
      > | null,
      null,
      ExtArgs,
      GlobalOmitOptions
    >;

    /**
     * Find one PriceHistory that matches the filter or throw an error with `error.code="P2025"`
     * if no matches were found.
     * @param {PriceHistoryFindUniqueOrThrowArgs} args - Arguments to find a PriceHistory
     * @example
     * // Get one PriceHistory
     * const priceHistory = await prisma.priceHistory.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends PriceHistoryFindUniqueOrThrowArgs>(
      args: SelectSubset<T, PriceHistoryFindUniqueOrThrowArgs<ExtArgs>>,
    ): Prisma__PriceHistoryClient<
      $Result.GetResult<
        Prisma.$PriceHistoryPayload<ExtArgs>,
        T,
        "findUniqueOrThrow",
        GlobalOmitOptions
      >,
      never,
      ExtArgs,
      GlobalOmitOptions
    >;

    /**
     * Find the first PriceHistory that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PriceHistoryFindFirstArgs} args - Arguments to find a PriceHistory
     * @example
     * // Get one PriceHistory
     * const priceHistory = await prisma.priceHistory.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends PriceHistoryFindFirstArgs>(
      args?: SelectSubset<T, PriceHistoryFindFirstArgs<ExtArgs>>,
    ): Prisma__PriceHistoryClient<
      $Result.GetResult<
        Prisma.$PriceHistoryPayload<ExtArgs>,
        T,
        "findFirst",
        GlobalOmitOptions
      > | null,
      null,
      ExtArgs,
      GlobalOmitOptions
    >;

    /**
     * Find the first PriceHistory that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PriceHistoryFindFirstOrThrowArgs} args - Arguments to find a PriceHistory
     * @example
     * // Get one PriceHistory
     * const priceHistory = await prisma.priceHistory.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends PriceHistoryFindFirstOrThrowArgs>(
      args?: SelectSubset<T, PriceHistoryFindFirstOrThrowArgs<ExtArgs>>,
    ): Prisma__PriceHistoryClient<
      $Result.GetResult<
        Prisma.$PriceHistoryPayload<ExtArgs>,
        T,
        "findFirstOrThrow",
        GlobalOmitOptions
      >,
      never,
      ExtArgs,
      GlobalOmitOptions
    >;

    /**
     * Find zero or more PriceHistories that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PriceHistoryFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all PriceHistories
     * const priceHistories = await prisma.priceHistory.findMany()
     *
     * // Get first 10 PriceHistories
     * const priceHistories = await prisma.priceHistory.findMany({ take: 10 })
     *
     * // Only select the `id`
     * const priceHistoryWithIdOnly = await prisma.priceHistory.findMany({ select: { id: true } })
     *
     */
    findMany<T extends PriceHistoryFindManyArgs>(
      args?: SelectSubset<T, PriceHistoryFindManyArgs<ExtArgs>>,
    ): Prisma.PrismaPromise<
      $Result.GetResult<
        Prisma.$PriceHistoryPayload<ExtArgs>,
        T,
        "findMany",
        GlobalOmitOptions
      >
    >;

    /**
     * Create a PriceHistory.
     * @param {PriceHistoryCreateArgs} args - Arguments to create a PriceHistory.
     * @example
     * // Create one PriceHistory
     * const PriceHistory = await prisma.priceHistory.create({
     *   data: {
     *     // ... data to create a PriceHistory
     *   }
     * })
     *
     */
    create<T extends PriceHistoryCreateArgs>(
      args: SelectSubset<T, PriceHistoryCreateArgs<ExtArgs>>,
    ): Prisma__PriceHistoryClient<
      $Result.GetResult<
        Prisma.$PriceHistoryPayload<ExtArgs>,
        T,
        "create",
        GlobalOmitOptions
      >,
      never,
      ExtArgs,
      GlobalOmitOptions
    >;

    /**
     * Create many PriceHistories.
     * @param {PriceHistoryCreateManyArgs} args - Arguments to create many PriceHistories.
     * @example
     * // Create many PriceHistories
     * const priceHistory = await prisma.priceHistory.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends PriceHistoryCreateManyArgs>(
      args?: SelectSubset<T, PriceHistoryCreateManyArgs<ExtArgs>>,
    ): Prisma.PrismaPromise<BatchPayload>;

    /**
     * Create many PriceHistories and returns the data saved in the database.
     * @param {PriceHistoryCreateManyAndReturnArgs} args - Arguments to create many PriceHistories.
     * @example
     * // Create many PriceHistories
     * const priceHistory = await prisma.priceHistory.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many PriceHistories and only return the `id`
     * const priceHistoryWithIdOnly = await prisma.priceHistory.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends PriceHistoryCreateManyAndReturnArgs>(
      args?: SelectSubset<T, PriceHistoryCreateManyAndReturnArgs<ExtArgs>>,
    ): Prisma.PrismaPromise<
      $Result.GetResult<
        Prisma.$PriceHistoryPayload<ExtArgs>,
        T,
        "createManyAndReturn",
        GlobalOmitOptions
      >
    >;

    /**
     * Delete a PriceHistory.
     * @param {PriceHistoryDeleteArgs} args - Arguments to delete one PriceHistory.
     * @example
     * // Delete one PriceHistory
     * const PriceHistory = await prisma.priceHistory.delete({
     *   where: {
     *     // ... filter to delete one PriceHistory
     *   }
     * })
     *
     */
    delete<T extends PriceHistoryDeleteArgs>(
      args: SelectSubset<T, PriceHistoryDeleteArgs<ExtArgs>>,
    ): Prisma__PriceHistoryClient<
      $Result.GetResult<
        Prisma.$PriceHistoryPayload<ExtArgs>,
        T,
        "delete",
        GlobalOmitOptions
      >,
      never,
      ExtArgs,
      GlobalOmitOptions
    >;

    /**
     * Update one PriceHistory.
     * @param {PriceHistoryUpdateArgs} args - Arguments to update one PriceHistory.
     * @example
     * // Update one PriceHistory
     * const priceHistory = await prisma.priceHistory.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends PriceHistoryUpdateArgs>(
      args: SelectSubset<T, PriceHistoryUpdateArgs<ExtArgs>>,
    ): Prisma__PriceHistoryClient<
      $Result.GetResult<
        Prisma.$PriceHistoryPayload<ExtArgs>,
        T,
        "update",
        GlobalOmitOptions
      >,
      never,
      ExtArgs,
      GlobalOmitOptions
    >;

    /**
     * Delete zero or more PriceHistories.
     * @param {PriceHistoryDeleteManyArgs} args - Arguments to filter PriceHistories to delete.
     * @example
     * // Delete a few PriceHistories
     * const { count } = await prisma.priceHistory.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends PriceHistoryDeleteManyArgs>(
      args?: SelectSubset<T, PriceHistoryDeleteManyArgs<ExtArgs>>,
    ): Prisma.PrismaPromise<BatchPayload>;

    /**
     * Update zero or more PriceHistories.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PriceHistoryUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many PriceHistories
     * const priceHistory = await prisma.priceHistory.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends PriceHistoryUpdateManyArgs>(
      args: SelectSubset<T, PriceHistoryUpdateManyArgs<ExtArgs>>,
    ): Prisma.PrismaPromise<BatchPayload>;

    /**
     * Update zero or more PriceHistories and returns the data updated in the database.
     * @param {PriceHistoryUpdateManyAndReturnArgs} args - Arguments to update many PriceHistories.
     * @example
     * // Update many PriceHistories
     * const priceHistory = await prisma.priceHistory.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more PriceHistories and only return the `id`
     * const priceHistoryWithIdOnly = await prisma.priceHistory.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    updateManyAndReturn<T extends PriceHistoryUpdateManyAndReturnArgs>(
      args: SelectSubset<T, PriceHistoryUpdateManyAndReturnArgs<ExtArgs>>,
    ): Prisma.PrismaPromise<
      $Result.GetResult<
        Prisma.$PriceHistoryPayload<ExtArgs>,
        T,
        "updateManyAndReturn",
        GlobalOmitOptions
      >
    >;

    /**
     * Create or update one PriceHistory.
     * @param {PriceHistoryUpsertArgs} args - Arguments to update or create a PriceHistory.
     * @example
     * // Update or create a PriceHistory
     * const priceHistory = await prisma.priceHistory.upsert({
     *   create: {
     *     // ... data to create a PriceHistory
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the PriceHistory we want to update
     *   }
     * })
     */
    upsert<T extends PriceHistoryUpsertArgs>(
      args: SelectSubset<T, PriceHistoryUpsertArgs<ExtArgs>>,
    ): Prisma__PriceHistoryClient<
      $Result.GetResult<
        Prisma.$PriceHistoryPayload<ExtArgs>,
        T,
        "upsert",
        GlobalOmitOptions
      >,
      never,
      ExtArgs,
      GlobalOmitOptions
    >;

    /**
     * Count the number of PriceHistories.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PriceHistoryCountArgs} args - Arguments to filter PriceHistories to count.
     * @example
     * // Count the number of PriceHistories
     * const count = await prisma.priceHistory.count({
     *   where: {
     *     // ... the filter for the PriceHistories we want to count
     *   }
     * })
     **/
    count<T extends PriceHistoryCountArgs>(
      args?: Subset<T, PriceHistoryCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<"select", any>
        ? T["select"] extends true
          ? number
          : GetScalarType<T["select"], PriceHistoryCountAggregateOutputType>
        : number
    >;

    /**
     * Allows you to perform aggregations operations on a PriceHistory.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PriceHistoryAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
     **/
    aggregate<T extends PriceHistoryAggregateArgs>(
      args: Subset<T, PriceHistoryAggregateArgs>,
    ): Prisma.PrismaPromise<GetPriceHistoryAggregateType<T>>;

    /**
     * Group by PriceHistory.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PriceHistoryGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ["city", "createdAt"],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     *
     **/
    groupBy<
      T extends PriceHistoryGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<"skip", Keys<T>>,
        Extends<"take", Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: PriceHistoryGroupByArgs["orderBy"] }
        : { orderBy?: PriceHistoryGroupByArgs["orderBy"] },
      OrderFields extends ExcludeUnderscoreKeys<
        Keys<MaybeTupleToUnion<T["orderBy"]>>
      >,
      ByFields extends MaybeTupleToUnion<T["by"]>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T["having"]>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T["by"] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
        ? `Error: "by" must not be empty.`
        : HavingValid extends False
          ? {
              [P in HavingFields]: P extends ByFields
                ? never
                : P extends string
                  ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
                  : [
                      Error,
                      "Field ",
                      P,
                      ` in "having" needs to be provided in "by"`,
                    ];
            }[HavingFields]
          : "take" extends Keys<T>
            ? "orderBy" extends Keys<T>
              ? ByValid extends True
                ? {}
                : {
                    [P in OrderFields]: P extends ByFields
                      ? never
                      : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
                  }[OrderFields]
              : "Error: If you provide "take", you also need to provide "orderBy""
            : "skip" extends Keys<T>
              ? "orderBy" extends Keys<T>
                ? ByValid extends True
                  ? {}
                  : {
                      [P in OrderFields]: P extends ByFields
                        ? never
                        : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
                    }[OrderFields]
                : "Error: If you provide "skip", you also need to provide "orderBy""
              : ByValid extends True
                ? {}
                : {
                    [P in OrderFields]: P extends ByFields
                      ? never
                      : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
                  }[OrderFields],
    >(
      args: SubsetIntersection<T, PriceHistoryGroupByArgs, OrderByArg> &
        InputErrors,
    ): {} extends InputErrors
      ? GetPriceHistoryGroupByPayload<T>
      : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the PriceHistory model
     */
    readonly fields: PriceHistoryFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for PriceHistory.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__PriceHistoryClient<
    T,
    Null = never,
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
    GlobalOmitOptions = {},
  > extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    stock<T extends StocksDefaultArgs<ExtArgs> = {}>(
      args?: Subset<T, StocksDefaultArgs<ExtArgs>>,
    ): Prisma__StocksClient<
      | $Result.GetResult<
          Prisma.$StocksPayload<ExtArgs>,
          T,
          "findUniqueOrThrow",
          GlobalOmitOptions
        >
      | Null,
      Null,
      ExtArgs,
      GlobalOmitOptions
    >;
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(
      onfulfilled?:
        | ((value: T) => TResult1 | PromiseLike<TResult1>)
        | undefined
        | null,
      onrejected?:
        | ((reason: any) => TResult2 | PromiseLike<TResult2>)
        | undefined
        | null,
    ): $Utils.JsPromise<TResult1 | TResult2>;
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(
      onrejected?:
        | ((reason: any) => TResult | PromiseLike<TResult>)
        | undefined
        | null,
    ): $Utils.JsPromise<T | TResult>;
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>;
  }

  /**
   * Fields of the PriceHistory model
   */
  interface PriceHistoryFieldRefs {
    readonly id: FieldRef<"PriceHistory", "String">;
    readonly stockId: FieldRef<"PriceHistory", "String">;
    readonly date: FieldRef<"PriceHistory", "DateTime">;
    readonly price: FieldRef<"PriceHistory", "Float">;
  }

  // Custom InputTypes
  /**
   * PriceHistory findUnique
   */
  export type PriceHistoryFindUniqueArgs<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    /**
     * Select specific fields to fetch from the PriceHistory
     */
    select?: PriceHistorySelect<ExtArgs> | null;
    /**
     * Omit specific fields from the PriceHistory
     */
    omit?: PriceHistoryOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PriceHistoryInclude<ExtArgs> | null;
    /**
     * Filter, which PriceHistory to fetch.
     */
    where: PriceHistoryWhereUniqueInput;
  };

  /**
   * PriceHistory findUniqueOrThrow
   */
  export type PriceHistoryFindUniqueOrThrowArgs<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    /**
     * Select specific fields to fetch from the PriceHistory
     */
    select?: PriceHistorySelect<ExtArgs> | null;
    /**
     * Omit specific fields from the PriceHistory
     */
    omit?: PriceHistoryOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PriceHistoryInclude<ExtArgs> | null;
    /**
     * Filter, which PriceHistory to fetch.
     */
    where: PriceHistoryWhereUniqueInput;
  };

  /**
   * PriceHistory findFirst
   */
  export type PriceHistoryFindFirstArgs<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    /**
     * Select specific fields to fetch from the PriceHistory
     */
    select?: PriceHistorySelect<ExtArgs> | null;
    /**
     * Omit specific fields from the PriceHistory
     */
    omit?: PriceHistoryOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PriceHistoryInclude<ExtArgs> | null;
    /**
     * Filter, which PriceHistory to fetch.
     */
    where?: PriceHistoryWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of PriceHistories to fetch.
     */
    orderBy?:
      | PriceHistoryOrderByWithRelationInput
      | PriceHistoryOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for PriceHistories.
     */
    cursor?: PriceHistoryWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` PriceHistories from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` PriceHistories.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of PriceHistories.
     */
    distinct?: PriceHistoryScalarFieldEnum | PriceHistoryScalarFieldEnum[];
  };

  /**
   * PriceHistory findFirstOrThrow
   */
  export type PriceHistoryFindFirstOrThrowArgs<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    /**
     * Select specific fields to fetch from the PriceHistory
     */
    select?: PriceHistorySelect<ExtArgs> | null;
    /**
     * Omit specific fields from the PriceHistory
     */
    omit?: PriceHistoryOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PriceHistoryInclude<ExtArgs> | null;
    /**
     * Filter, which PriceHistory to fetch.
     */
    where?: PriceHistoryWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of PriceHistories to fetch.
     */
    orderBy?:
      | PriceHistoryOrderByWithRelationInput
      | PriceHistoryOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for PriceHistories.
     */
    cursor?: PriceHistoryWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` PriceHistories from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` PriceHistories.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of PriceHistories.
     */
    distinct?: PriceHistoryScalarFieldEnum | PriceHistoryScalarFieldEnum[];
  };

  /**
   * PriceHistory findMany
   */
  export type PriceHistoryFindManyArgs<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    /**
     * Select specific fields to fetch from the PriceHistory
     */
    select?: PriceHistorySelect<ExtArgs> | null;
    /**
     * Omit specific fields from the PriceHistory
     */
    omit?: PriceHistoryOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PriceHistoryInclude<ExtArgs> | null;
    /**
     * Filter, which PriceHistories to fetch.
     */
    where?: PriceHistoryWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of PriceHistories to fetch.
     */
    orderBy?:
      | PriceHistoryOrderByWithRelationInput
      | PriceHistoryOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing PriceHistories.
     */
    cursor?: PriceHistoryWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` PriceHistories from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` PriceHistories.
     */
    skip?: number;
    distinct?: PriceHistoryScalarFieldEnum | PriceHistoryScalarFieldEnum[];
  };

  /**
   * PriceHistory create
   */
  export type PriceHistoryCreateArgs<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    /**
     * Select specific fields to fetch from the PriceHistory
     */
    select?: PriceHistorySelect<ExtArgs> | null;
    /**
     * Omit specific fields from the PriceHistory
     */
    omit?: PriceHistoryOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PriceHistoryInclude<ExtArgs> | null;
    /**
     * The data needed to create a PriceHistory.
     */
    data: XOR<PriceHistoryCreateInput, PriceHistoryUncheckedCreateInput>;
  };

  /**
   * PriceHistory createMany
   */
  export type PriceHistoryCreateManyArgs<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    /**
     * The data used to create many PriceHistories.
     */
    data: PriceHistoryCreateManyInput | PriceHistoryCreateManyInput[];
    skipDuplicates?: boolean;
  };

  /**
   * PriceHistory createManyAndReturn
   */
  export type PriceHistoryCreateManyAndReturnArgs<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    /**
     * Select specific fields to fetch from the PriceHistory
     */
    select?: PriceHistorySelectCreateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the PriceHistory
     */
    omit?: PriceHistoryOmit<ExtArgs> | null;
    /**
     * The data used to create many PriceHistories.
     */
    data: PriceHistoryCreateManyInput | PriceHistoryCreateManyInput[];
    skipDuplicates?: boolean;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PriceHistoryIncludeCreateManyAndReturn<ExtArgs> | null;
  };

  /**
   * PriceHistory update
   */
  export type PriceHistoryUpdateArgs<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    /**
     * Select specific fields to fetch from the PriceHistory
     */
    select?: PriceHistorySelect<ExtArgs> | null;
    /**
     * Omit specific fields from the PriceHistory
     */
    omit?: PriceHistoryOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PriceHistoryInclude<ExtArgs> | null;
    /**
     * The data needed to update a PriceHistory.
     */
    data: XOR<PriceHistoryUpdateInput, PriceHistoryUncheckedUpdateInput>;
    /**
     * Choose, which PriceHistory to update.
     */
    where: PriceHistoryWhereUniqueInput;
  };

  /**
   * PriceHistory updateMany
   */
  export type PriceHistoryUpdateManyArgs<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    /**
     * The data used to update PriceHistories.
     */
    data: XOR<
      PriceHistoryUpdateManyMutationInput,
      PriceHistoryUncheckedUpdateManyInput
    >;
    /**
     * Filter which PriceHistories to update
     */
    where?: PriceHistoryWhereInput;
    /**
     * Limit how many PriceHistories to update.
     */
    limit?: number;
  };

  /**
   * PriceHistory updateManyAndReturn
   */
  export type PriceHistoryUpdateManyAndReturnArgs<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    /**
     * Select specific fields to fetch from the PriceHistory
     */
    select?: PriceHistorySelectUpdateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the PriceHistory
     */
    omit?: PriceHistoryOmit<ExtArgs> | null;
    /**
     * The data used to update PriceHistories.
     */
    data: XOR<
      PriceHistoryUpdateManyMutationInput,
      PriceHistoryUncheckedUpdateManyInput
    >;
    /**
     * Filter which PriceHistories to update
     */
    where?: PriceHistoryWhereInput;
    /**
     * Limit how many PriceHistories to update.
     */
    limit?: number;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PriceHistoryIncludeUpdateManyAndReturn<ExtArgs> | null;
  };

  /**
   * PriceHistory upsert
   */
  export type PriceHistoryUpsertArgs<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    /**
     * Select specific fields to fetch from the PriceHistory
     */
    select?: PriceHistorySelect<ExtArgs> | null;
    /**
     * Omit specific fields from the PriceHistory
     */
    omit?: PriceHistoryOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PriceHistoryInclude<ExtArgs> | null;
    /**
     * The filter to search for the PriceHistory to update in case it exists.
     */
    where: PriceHistoryWhereUniqueInput;
    /**
     * In case the PriceHistory found by the `where` argument doesn"t exist, create a new PriceHistory with this data.
     */
    create: XOR<PriceHistoryCreateInput, PriceHistoryUncheckedCreateInput>;
    /**
     * In case the PriceHistory was found with the provided `where` argument, update it with this data.
     */
    update: XOR<PriceHistoryUpdateInput, PriceHistoryUncheckedUpdateInput>;
  };

  /**
   * PriceHistory delete
   */
  export type PriceHistoryDeleteArgs<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    /**
     * Select specific fields to fetch from the PriceHistory
     */
    select?: PriceHistorySelect<ExtArgs> | null;
    /**
     * Omit specific fields from the PriceHistory
     */
    omit?: PriceHistoryOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PriceHistoryInclude<ExtArgs> | null;
    /**
     * Filter which PriceHistory to delete.
     */
    where: PriceHistoryWhereUniqueInput;
  };

  /**
   * PriceHistory deleteMany
   */
  export type PriceHistoryDeleteManyArgs<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    /**
     * Filter which PriceHistories to delete
     */
    where?: PriceHistoryWhereInput;
    /**
     * Limit how many PriceHistories to delete.
     */
    limit?: number;
  };

  /**
   * PriceHistory without action
   */
  export type PriceHistoryDefaultArgs<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    /**
     * Select specific fields to fetch from the PriceHistory
     */
    select?: PriceHistorySelect<ExtArgs> | null;
    /**
     * Omit specific fields from the PriceHistory
     */
    omit?: PriceHistoryOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PriceHistoryInclude<ExtArgs> | null;
  };

  /**
   * Model userStock
   */

  export type AggregateuserStock = {
    _count: userStockCountAggregateOutputType | null;
    _avg: userStockAvgAggregateOutputType | null;
    _sum: userStockSumAggregateOutputType | null;
    _min: userStockMinAggregateOutputType | null;
    _max: userStockMaxAggregateOutputType | null;
  };

  export type userStockAvgAggregateOutputType = {
    buyPrice: number | null;
  };

  export type userStockSumAggregateOutputType = {
    buyPrice: number | null;
  };

  export type userStockMinAggregateOutputType = {
    id: string | null;
    name: string | null;
    buyPrice: number | null;
    createdAt: Date | null;
    updatedAt: Date | null;
  };

  export type userStockMaxAggregateOutputType = {
    id: string | null;
    name: string | null;
    buyPrice: number | null;
    createdAt: Date | null;
    updatedAt: Date | null;
  };

  export type userStockCountAggregateOutputType = {
    id: number;
    name: number;
    buyPrice: number;
    createdAt: number;
    updatedAt: number;
    _all: number;
  };

  export type userStockAvgAggregateInputType = {
    buyPrice?: true;
  };

  export type userStockSumAggregateInputType = {
    buyPrice?: true;
  };

  export type userStockMinAggregateInputType = {
    id?: true;
    name?: true;
    buyPrice?: true;
    createdAt?: true;
    updatedAt?: true;
  };

  export type userStockMaxAggregateInputType = {
    id?: true;
    name?: true;
    buyPrice?: true;
    createdAt?: true;
    updatedAt?: true;
  };

  export type userStockCountAggregateInputType = {
    id?: true;
    name?: true;
    buyPrice?: true;
    createdAt?: true;
    updatedAt?: true;
    _all?: true;
  };

  export type userStockAggregateArgs<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    /**
     * Filter which userStock to aggregate.
     */
    where?: userStockWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of userStocks to fetch.
     */
    orderBy?:
      | userStockOrderByWithRelationInput
      | userStockOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: userStockWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` userStocks from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` userStocks.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned userStocks
     **/
    _count?: true | userStockCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to average
     **/
    _avg?: userStockAvgAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to sum
     **/
    _sum?: userStockSumAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
     **/
    _min?: userStockMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
     **/
    _max?: userStockMaxAggregateInputType;
  };

  export type GetuserStockAggregateType<T extends userStockAggregateArgs> = {
    [P in keyof T & keyof AggregateuserStock]: P extends "_count" | "count"
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateuserStock[P]>
      : GetScalarType<T[P], AggregateuserStock[P]>;
  };

  export type userStockGroupByArgs<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    where?: userStockWhereInput;
    orderBy?:
      | userStockOrderByWithAggregationInput
      | userStockOrderByWithAggregationInput[];
    by: userStockScalarFieldEnum[] | userStockScalarFieldEnum;
    having?: userStockScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: userStockCountAggregateInputType | true;
    _avg?: userStockAvgAggregateInputType;
    _sum?: userStockSumAggregateInputType;
    _min?: userStockMinAggregateInputType;
    _max?: userStockMaxAggregateInputType;
  };

  export type userStockGroupByOutputType = {
    id: string;
    name: string;
    buyPrice: number;
    createdAt: Date;
    updatedAt: Date;
    _count: userStockCountAggregateOutputType | null;
    _avg: userStockAvgAggregateOutputType | null;
    _sum: userStockSumAggregateOutputType | null;
    _min: userStockMinAggregateOutputType | null;
    _max: userStockMaxAggregateOutputType | null;
  };

  type GetuserStockGroupByPayload<T extends userStockGroupByArgs> =
    Prisma.PrismaPromise<
      Array<
        PickEnumerable<userStockGroupByOutputType, T["by"]> & {
          [P in keyof T & keyof userStockGroupByOutputType]: P extends "_count"
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], userStockGroupByOutputType[P]>
            : GetScalarType<T[P], userStockGroupByOutputType[P]>;
        }
      >
    >;

  export type userStockSelect<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = $Extensions.GetSelect<
    {
      id?: boolean;
      name?: boolean;
      buyPrice?: boolean;
      createdAt?: boolean;
      updatedAt?: boolean;
    },
    ExtArgs["result"]["userStock"]
  >;

  export type userStockSelectCreateManyAndReturn<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = $Extensions.GetSelect<
    {
      id?: boolean;
      name?: boolean;
      buyPrice?: boolean;
      createdAt?: boolean;
      updatedAt?: boolean;
    },
    ExtArgs["result"]["userStock"]
  >;

  export type userStockSelectUpdateManyAndReturn<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = $Extensions.GetSelect<
    {
      id?: boolean;
      name?: boolean;
      buyPrice?: boolean;
      createdAt?: boolean;
      updatedAt?: boolean;
    },
    ExtArgs["result"]["userStock"]
  >;

  export type userStockSelectScalar = {
    id?: boolean;
    name?: boolean;
    buyPrice?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
  };

  export type userStockOmit<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = $Extensions.GetOmit<
    "id" | "name" | "buyPrice" | "createdAt" | "updatedAt",
    ExtArgs["result"]["userStock"]
  >;

  export type $userStockPayload<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    name: "userStock";
    objects: {};
    scalars: $Extensions.GetPayloadResult<
      {
        id: string;
        name: string;
        buyPrice: number;
        createdAt: Date;
        updatedAt: Date;
      },
      ExtArgs["result"]["userStock"]
    >;
    composites: {};
  };

  type userStockGetPayload<
    S extends boolean | null | undefined | userStockDefaultArgs,
  > = $Result.GetResult<Prisma.$userStockPayload, S>;

  type userStockCountArgs<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = Omit<
    userStockFindManyArgs,
    "select" | "include" | "distinct" | "omit"
  > & {
    select?: userStockCountAggregateInputType | true;
  };

  export interface userStockDelegate<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
    GlobalOmitOptions = {},
  > {
    [K: symbol]: {
      types: Prisma.TypeMap<ExtArgs>["model"]["userStock"];
      meta: { name: "userStock" };
    };
    /**
     * Find zero or one userStock that matches the filter.
     * @param {userStockFindUniqueArgs} args - Arguments to find a userStock
     * @example
     * // Get one userStock
     * const userStock = await prisma.userStock.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends userStockFindUniqueArgs>(
      args: SelectSubset<T, userStockFindUniqueArgs<ExtArgs>>,
    ): Prisma__userStockClient<
      $Result.GetResult<
        Prisma.$userStockPayload<ExtArgs>,
        T,
        "findUnique",
        GlobalOmitOptions
      > | null,
      null,
      ExtArgs,
      GlobalOmitOptions
    >;

    /**
     * Find one userStock that matches the filter or throw an error with `error.code="P2025"`
     * if no matches were found.
     * @param {userStockFindUniqueOrThrowArgs} args - Arguments to find a userStock
     * @example
     * // Get one userStock
     * const userStock = await prisma.userStock.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends userStockFindUniqueOrThrowArgs>(
      args: SelectSubset<T, userStockFindUniqueOrThrowArgs<ExtArgs>>,
    ): Prisma__userStockClient<
      $Result.GetResult<
        Prisma.$userStockPayload<ExtArgs>,
        T,
        "findUniqueOrThrow",
        GlobalOmitOptions
      >,
      never,
      ExtArgs,
      GlobalOmitOptions
    >;

    /**
     * Find the first userStock that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {userStockFindFirstArgs} args - Arguments to find a userStock
     * @example
     * // Get one userStock
     * const userStock = await prisma.userStock.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends userStockFindFirstArgs>(
      args?: SelectSubset<T, userStockFindFirstArgs<ExtArgs>>,
    ): Prisma__userStockClient<
      $Result.GetResult<
        Prisma.$userStockPayload<ExtArgs>,
        T,
        "findFirst",
        GlobalOmitOptions
      > | null,
      null,
      ExtArgs,
      GlobalOmitOptions
    >;

    /**
     * Find the first userStock that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {userStockFindFirstOrThrowArgs} args - Arguments to find a userStock
     * @example
     * // Get one userStock
     * const userStock = await prisma.userStock.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends userStockFindFirstOrThrowArgs>(
      args?: SelectSubset<T, userStockFindFirstOrThrowArgs<ExtArgs>>,
    ): Prisma__userStockClient<
      $Result.GetResult<
        Prisma.$userStockPayload<ExtArgs>,
        T,
        "findFirstOrThrow",
        GlobalOmitOptions
      >,
      never,
      ExtArgs,
      GlobalOmitOptions
    >;

    /**
     * Find zero or more userStocks that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {userStockFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all userStocks
     * const userStocks = await prisma.userStock.findMany()
     *
     * // Get first 10 userStocks
     * const userStocks = await prisma.userStock.findMany({ take: 10 })
     *
     * // Only select the `id`
     * const userStockWithIdOnly = await prisma.userStock.findMany({ select: { id: true } })
     *
     */
    findMany<T extends userStockFindManyArgs>(
      args?: SelectSubset<T, userStockFindManyArgs<ExtArgs>>,
    ): Prisma.PrismaPromise<
      $Result.GetResult<
        Prisma.$userStockPayload<ExtArgs>,
        T,
        "findMany",
        GlobalOmitOptions
      >
    >;

    /**
     * Create a userStock.
     * @param {userStockCreateArgs} args - Arguments to create a userStock.
     * @example
     * // Create one userStock
     * const userStock = await prisma.userStock.create({
     *   data: {
     *     // ... data to create a userStock
     *   }
     * })
     *
     */
    create<T extends userStockCreateArgs>(
      args: SelectSubset<T, userStockCreateArgs<ExtArgs>>,
    ): Prisma__userStockClient<
      $Result.GetResult<
        Prisma.$userStockPayload<ExtArgs>,
        T,
        "create",
        GlobalOmitOptions
      >,
      never,
      ExtArgs,
      GlobalOmitOptions
    >;

    /**
     * Create many userStocks.
     * @param {userStockCreateManyArgs} args - Arguments to create many userStocks.
     * @example
     * // Create many userStocks
     * const userStock = await prisma.userStock.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends userStockCreateManyArgs>(
      args?: SelectSubset<T, userStockCreateManyArgs<ExtArgs>>,
    ): Prisma.PrismaPromise<BatchPayload>;

    /**
     * Create many userStocks and returns the data saved in the database.
     * @param {userStockCreateManyAndReturnArgs} args - Arguments to create many userStocks.
     * @example
     * // Create many userStocks
     * const userStock = await prisma.userStock.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many userStocks and only return the `id`
     * const userStockWithIdOnly = await prisma.userStock.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends userStockCreateManyAndReturnArgs>(
      args?: SelectSubset<T, userStockCreateManyAndReturnArgs<ExtArgs>>,
    ): Prisma.PrismaPromise<
      $Result.GetResult<
        Prisma.$userStockPayload<ExtArgs>,
        T,
        "createManyAndReturn",
        GlobalOmitOptions
      >
    >;

    /**
     * Delete a userStock.
     * @param {userStockDeleteArgs} args - Arguments to delete one userStock.
     * @example
     * // Delete one userStock
     * const userStock = await prisma.userStock.delete({
     *   where: {
     *     // ... filter to delete one userStock
     *   }
     * })
     *
     */
    delete<T extends userStockDeleteArgs>(
      args: SelectSubset<T, userStockDeleteArgs<ExtArgs>>,
    ): Prisma__userStockClient<
      $Result.GetResult<
        Prisma.$userStockPayload<ExtArgs>,
        T,
        "delete",
        GlobalOmitOptions
      >,
      never,
      ExtArgs,
      GlobalOmitOptions
    >;

    /**
     * Update one userStock.
     * @param {userStockUpdateArgs} args - Arguments to update one userStock.
     * @example
     * // Update one userStock
     * const userStock = await prisma.userStock.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends userStockUpdateArgs>(
      args: SelectSubset<T, userStockUpdateArgs<ExtArgs>>,
    ): Prisma__userStockClient<
      $Result.GetResult<
        Prisma.$userStockPayload<ExtArgs>,
        T,
        "update",
        GlobalOmitOptions
      >,
      never,
      ExtArgs,
      GlobalOmitOptions
    >;

    /**
     * Delete zero or more userStocks.
     * @param {userStockDeleteManyArgs} args - Arguments to filter userStocks to delete.
     * @example
     * // Delete a few userStocks
     * const { count } = await prisma.userStock.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends userStockDeleteManyArgs>(
      args?: SelectSubset<T, userStockDeleteManyArgs<ExtArgs>>,
    ): Prisma.PrismaPromise<BatchPayload>;

    /**
     * Update zero or more userStocks.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {userStockUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many userStocks
     * const userStock = await prisma.userStock.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends userStockUpdateManyArgs>(
      args: SelectSubset<T, userStockUpdateManyArgs<ExtArgs>>,
    ): Prisma.PrismaPromise<BatchPayload>;

    /**
     * Update zero or more userStocks and returns the data updated in the database.
     * @param {userStockUpdateManyAndReturnArgs} args - Arguments to update many userStocks.
     * @example
     * // Update many userStocks
     * const userStock = await prisma.userStock.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more userStocks and only return the `id`
     * const userStockWithIdOnly = await prisma.userStock.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    updateManyAndReturn<T extends userStockUpdateManyAndReturnArgs>(
      args: SelectSubset<T, userStockUpdateManyAndReturnArgs<ExtArgs>>,
    ): Prisma.PrismaPromise<
      $Result.GetResult<
        Prisma.$userStockPayload<ExtArgs>,
        T,
        "updateManyAndReturn",
        GlobalOmitOptions
      >
    >;

    /**
     * Create or update one userStock.
     * @param {userStockUpsertArgs} args - Arguments to update or create a userStock.
     * @example
     * // Update or create a userStock
     * const userStock = await prisma.userStock.upsert({
     *   create: {
     *     // ... data to create a userStock
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the userStock we want to update
     *   }
     * })
     */
    upsert<T extends userStockUpsertArgs>(
      args: SelectSubset<T, userStockUpsertArgs<ExtArgs>>,
    ): Prisma__userStockClient<
      $Result.GetResult<
        Prisma.$userStockPayload<ExtArgs>,
        T,
        "upsert",
        GlobalOmitOptions
      >,
      never,
      ExtArgs,
      GlobalOmitOptions
    >;

    /**
     * Count the number of userStocks.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {userStockCountArgs} args - Arguments to filter userStocks to count.
     * @example
     * // Count the number of userStocks
     * const count = await prisma.userStock.count({
     *   where: {
     *     // ... the filter for the userStocks we want to count
     *   }
     * })
     **/
    count<T extends userStockCountArgs>(
      args?: Subset<T, userStockCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<"select", any>
        ? T["select"] extends true
          ? number
          : GetScalarType<T["select"], userStockCountAggregateOutputType>
        : number
    >;

    /**
     * Allows you to perform aggregations operations on a userStock.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {userStockAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
     **/
    aggregate<T extends userStockAggregateArgs>(
      args: Subset<T, userStockAggregateArgs>,
    ): Prisma.PrismaPromise<GetuserStockAggregateType<T>>;

    /**
     * Group by userStock.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {userStockGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ["city", "createdAt"],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     *
     **/
    groupBy<
      T extends userStockGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<"skip", Keys<T>>,
        Extends<"take", Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: userStockGroupByArgs["orderBy"] }
        : { orderBy?: userStockGroupByArgs["orderBy"] },
      OrderFields extends ExcludeUnderscoreKeys<
        Keys<MaybeTupleToUnion<T["orderBy"]>>
      >,
      ByFields extends MaybeTupleToUnion<T["by"]>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T["having"]>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T["by"] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
        ? `Error: "by" must not be empty.`
        : HavingValid extends False
          ? {
              [P in HavingFields]: P extends ByFields
                ? never
                : P extends string
                  ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
                  : [
                      Error,
                      "Field ",
                      P,
                      ` in "having" needs to be provided in "by"`,
                    ];
            }[HavingFields]
          : "take" extends Keys<T>
            ? "orderBy" extends Keys<T>
              ? ByValid extends True
                ? {}
                : {
                    [P in OrderFields]: P extends ByFields
                      ? never
                      : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
                  }[OrderFields]
              : "Error: If you provide "take", you also need to provide "orderBy""
            : "skip" extends Keys<T>
              ? "orderBy" extends Keys<T>
                ? ByValid extends True
                  ? {}
                  : {
                      [P in OrderFields]: P extends ByFields
                        ? never
                        : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
                    }[OrderFields]
                : "Error: If you provide "skip", you also need to provide "orderBy""
              : ByValid extends True
                ? {}
                : {
                    [P in OrderFields]: P extends ByFields
                      ? never
                      : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
                  }[OrderFields],
    >(
      args: SubsetIntersection<T, userStockGroupByArgs, OrderByArg> &
        InputErrors,
    ): {} extends InputErrors
      ? GetuserStockGroupByPayload<T>
      : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the userStock model
     */
    readonly fields: userStockFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for userStock.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__userStockClient<
    T,
    Null = never,
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
    GlobalOmitOptions = {},
  > extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(
      onfulfilled?:
        | ((value: T) => TResult1 | PromiseLike<TResult1>)
        | undefined
        | null,
      onrejected?:
        | ((reason: any) => TResult2 | PromiseLike<TResult2>)
        | undefined
        | null,
    ): $Utils.JsPromise<TResult1 | TResult2>;
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(
      onrejected?:
        | ((reason: any) => TResult | PromiseLike<TResult>)
        | undefined
        | null,
    ): $Utils.JsPromise<T | TResult>;
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>;
  }

  /**
   * Fields of the userStock model
   */
  interface userStockFieldRefs {
    readonly id: FieldRef<"userStock", "String">;
    readonly name: FieldRef<"userStock", "String">;
    readonly buyPrice: FieldRef<"userStock", "Float">;
    readonly createdAt: FieldRef<"userStock", "DateTime">;
    readonly updatedAt: FieldRef<"userStock", "DateTime">;
  }

  // Custom InputTypes
  /**
   * userStock findUnique
   */
  export type userStockFindUniqueArgs<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    /**
     * Select specific fields to fetch from the userStock
     */
    select?: userStockSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the userStock
     */
    omit?: userStockOmit<ExtArgs> | null;
    /**
     * Filter, which userStock to fetch.
     */
    where: userStockWhereUniqueInput;
  };

  /**
   * userStock findUniqueOrThrow
   */
  export type userStockFindUniqueOrThrowArgs<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    /**
     * Select specific fields to fetch from the userStock
     */
    select?: userStockSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the userStock
     */
    omit?: userStockOmit<ExtArgs> | null;
    /**
     * Filter, which userStock to fetch.
     */
    where: userStockWhereUniqueInput;
  };

  /**
   * userStock findFirst
   */
  export type userStockFindFirstArgs<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    /**
     * Select specific fields to fetch from the userStock
     */
    select?: userStockSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the userStock
     */
    omit?: userStockOmit<ExtArgs> | null;
    /**
     * Filter, which userStock to fetch.
     */
    where?: userStockWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of userStocks to fetch.
     */
    orderBy?:
      | userStockOrderByWithRelationInput
      | userStockOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for userStocks.
     */
    cursor?: userStockWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` userStocks from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` userStocks.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of userStocks.
     */
    distinct?: userStockScalarFieldEnum | userStockScalarFieldEnum[];
  };

  /**
   * userStock findFirstOrThrow
   */
  export type userStockFindFirstOrThrowArgs<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    /**
     * Select specific fields to fetch from the userStock
     */
    select?: userStockSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the userStock
     */
    omit?: userStockOmit<ExtArgs> | null;
    /**
     * Filter, which userStock to fetch.
     */
    where?: userStockWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of userStocks to fetch.
     */
    orderBy?:
      | userStockOrderByWithRelationInput
      | userStockOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for userStocks.
     */
    cursor?: userStockWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` userStocks from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` userStocks.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of userStocks.
     */
    distinct?: userStockScalarFieldEnum | userStockScalarFieldEnum[];
  };

  /**
   * userStock findMany
   */
  export type userStockFindManyArgs<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    /**
     * Select specific fields to fetch from the userStock
     */
    select?: userStockSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the userStock
     */
    omit?: userStockOmit<ExtArgs> | null;
    /**
     * Filter, which userStocks to fetch.
     */
    where?: userStockWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of userStocks to fetch.
     */
    orderBy?:
      | userStockOrderByWithRelationInput
      | userStockOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing userStocks.
     */
    cursor?: userStockWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` userStocks from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` userStocks.
     */
    skip?: number;
    distinct?: userStockScalarFieldEnum | userStockScalarFieldEnum[];
  };

  /**
   * userStock create
   */
  export type userStockCreateArgs<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    /**
     * Select specific fields to fetch from the userStock
     */
    select?: userStockSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the userStock
     */
    omit?: userStockOmit<ExtArgs> | null;
    /**
     * The data needed to create a userStock.
     */
    data: XOR<userStockCreateInput, userStockUncheckedCreateInput>;
  };

  /**
   * userStock createMany
   */
  export type userStockCreateManyArgs<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    /**
     * The data used to create many userStocks.
     */
    data: userStockCreateManyInput | userStockCreateManyInput[];
    skipDuplicates?: boolean;
  };

  /**
   * userStock createManyAndReturn
   */
  export type userStockCreateManyAndReturnArgs<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    /**
     * Select specific fields to fetch from the userStock
     */
    select?: userStockSelectCreateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the userStock
     */
    omit?: userStockOmit<ExtArgs> | null;
    /**
     * The data used to create many userStocks.
     */
    data: userStockCreateManyInput | userStockCreateManyInput[];
    skipDuplicates?: boolean;
  };

  /**
   * userStock update
   */
  export type userStockUpdateArgs<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    /**
     * Select specific fields to fetch from the userStock
     */
    select?: userStockSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the userStock
     */
    omit?: userStockOmit<ExtArgs> | null;
    /**
     * The data needed to update a userStock.
     */
    data: XOR<userStockUpdateInput, userStockUncheckedUpdateInput>;
    /**
     * Choose, which userStock to update.
     */
    where: userStockWhereUniqueInput;
  };

  /**
   * userStock updateMany
   */
  export type userStockUpdateManyArgs<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    /**
     * The data used to update userStocks.
     */
    data: XOR<
      userStockUpdateManyMutationInput,
      userStockUncheckedUpdateManyInput
    >;
    /**
     * Filter which userStocks to update
     */
    where?: userStockWhereInput;
    /**
     * Limit how many userStocks to update.
     */
    limit?: number;
  };

  /**
   * userStock updateManyAndReturn
   */
  export type userStockUpdateManyAndReturnArgs<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    /**
     * Select specific fields to fetch from the userStock
     */
    select?: userStockSelectUpdateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the userStock
     */
    omit?: userStockOmit<ExtArgs> | null;
    /**
     * The data used to update userStocks.
     */
    data: XOR<
      userStockUpdateManyMutationInput,
      userStockUncheckedUpdateManyInput
    >;
    /**
     * Filter which userStocks to update
     */
    where?: userStockWhereInput;
    /**
     * Limit how many userStocks to update.
     */
    limit?: number;
  };

  /**
   * userStock upsert
   */
  export type userStockUpsertArgs<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    /**
     * Select specific fields to fetch from the userStock
     */
    select?: userStockSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the userStock
     */
    omit?: userStockOmit<ExtArgs> | null;
    /**
     * The filter to search for the userStock to update in case it exists.
     */
    where: userStockWhereUniqueInput;
    /**
     * In case the userStock found by the `where` argument doesn"t exist, create a new userStock with this data.
     */
    create: XOR<userStockCreateInput, userStockUncheckedCreateInput>;
    /**
     * In case the userStock was found with the provided `where` argument, update it with this data.
     */
    update: XOR<userStockUpdateInput, userStockUncheckedUpdateInput>;
  };

  /**
   * userStock delete
   */
  export type userStockDeleteArgs<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    /**
     * Select specific fields to fetch from the userStock
     */
    select?: userStockSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the userStock
     */
    omit?: userStockOmit<ExtArgs> | null;
    /**
     * Filter which userStock to delete.
     */
    where: userStockWhereUniqueInput;
  };

  /**
   * userStock deleteMany
   */
  export type userStockDeleteManyArgs<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    /**
     * Filter which userStocks to delete
     */
    where?: userStockWhereInput;
    /**
     * Limit how many userStocks to delete.
     */
    limit?: number;
  };

  /**
   * userStock without action
   */
  export type userStockDefaultArgs<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    /**
     * Select specific fields to fetch from the userStock
     */
    select?: userStockSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the userStock
     */
    omit?: userStockOmit<ExtArgs> | null;
  };

  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    ReadUncommitted: "ReadUncommitted";
    ReadCommitted: "ReadCommitted";
    RepeatableRead: "RepeatableRead";
    Serializable: "Serializable";
  };

  export type TransactionIsolationLevel =
    (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel];

  export const StocksScalarFieldEnum: {
    id: "id";
    name: "name";
    symbol: "symbol";
    currentPrice: "currentPrice";
    createdAt: "createdAt";
  };

  export type StocksScalarFieldEnum =
    (typeof StocksScalarFieldEnum)[keyof typeof StocksScalarFieldEnum];

  export const PriceHistoryScalarFieldEnum: {
    id: "id";
    stockId: "stockId";
    date: "date";
    price: "price";
  };

  export type PriceHistoryScalarFieldEnum =
    (typeof PriceHistoryScalarFieldEnum)[keyof typeof PriceHistoryScalarFieldEnum];

  export const userStockScalarFieldEnum: {
    id: "id";
    name: "name";
    buyPrice: "buyPrice";
    createdAt: "createdAt";
    updatedAt: "updatedAt";
  };

  export type userStockScalarFieldEnum =
    (typeof userStockScalarFieldEnum)[keyof typeof userStockScalarFieldEnum];

  export const SortOrder: {
    asc: "asc";
    desc: "desc";
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder];

  export const QueryMode: {
    default: "default";
    insensitive: "insensitive";
  };

  export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode];

  /**
   * Field references
   */

  /**
   * Reference to a field of type "String"
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<
    $PrismaModel,
    "String"
  >;

  /**
   * Reference to a field of type "String[]"
   */
  export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<
    $PrismaModel,
    "String[]"
  >;

  /**
   * Reference to a field of type "Float"
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<
    $PrismaModel,
    "Float"
  >;

  /**
   * Reference to a field of type "Float[]"
   */
  export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<
    $PrismaModel,
    "Float[]"
  >;

  /**
   * Reference to a field of type "DateTime"
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<
    $PrismaModel,
    "DateTime"
  >;

  /**
   * Reference to a field of type "DateTime[]"
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<
    $PrismaModel,
    "DateTime[]"
  >;

  /**
   * Reference to a field of type "Int"
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<
    $PrismaModel,
    "Int"
  >;

  /**
   * Reference to a field of type "Int[]"
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<
    $PrismaModel,
    "Int[]"
  >;

  /**
   * Deep Input Types
   */

  export type StocksWhereInput = {
    AND?: StocksWhereInput | StocksWhereInput[];
    OR?: StocksWhereInput[];
    NOT?: StocksWhereInput | StocksWhereInput[];
    id?: UuidFilter<"Stocks"> | string;
    name?: StringFilter<"Stocks"> | string;
    symbol?: StringFilter<"Stocks"> | string;
    currentPrice?: FloatFilter<"Stocks"> | number;
    createdAt?: DateTimeFilter<"Stocks"> | Date | string;
    priceHistory?: PriceHistoryListRelationFilter;
  };

  export type StocksOrderByWithRelationInput = {
    id?: SortOrder;
    name?: SortOrder;
    symbol?: SortOrder;
    currentPrice?: SortOrder;
    createdAt?: SortOrder;
    priceHistory?: PriceHistoryOrderByRelationAggregateInput;
  };

  export type StocksWhereUniqueInput = Prisma.AtLeast<
    {
      id?: string;
      symbol?: string;
      AND?: StocksWhereInput | StocksWhereInput[];
      OR?: StocksWhereInput[];
      NOT?: StocksWhereInput | StocksWhereInput[];
      name?: StringFilter<"Stocks"> | string;
      currentPrice?: FloatFilter<"Stocks"> | number;
      createdAt?: DateTimeFilter<"Stocks"> | Date | string;
      priceHistory?: PriceHistoryListRelationFilter;
    },
    "id" | "symbol"
  >;

  export type StocksOrderByWithAggregationInput = {
    id?: SortOrder;
    name?: SortOrder;
    symbol?: SortOrder;
    currentPrice?: SortOrder;
    createdAt?: SortOrder;
    _count?: StocksCountOrderByAggregateInput;
    _avg?: StocksAvgOrderByAggregateInput;
    _max?: StocksMaxOrderByAggregateInput;
    _min?: StocksMinOrderByAggregateInput;
    _sum?: StocksSumOrderByAggregateInput;
  };

  export type StocksScalarWhereWithAggregatesInput = {
    AND?:
      | StocksScalarWhereWithAggregatesInput
      | StocksScalarWhereWithAggregatesInput[];
    OR?: StocksScalarWhereWithAggregatesInput[];
    NOT?:
      | StocksScalarWhereWithAggregatesInput
      | StocksScalarWhereWithAggregatesInput[];
    id?: UuidWithAggregatesFilter<"Stocks"> | string;
    name?: StringWithAggregatesFilter<"Stocks"> | string;
    symbol?: StringWithAggregatesFilter<"Stocks"> | string;
    currentPrice?: FloatWithAggregatesFilter<"Stocks"> | number;
    createdAt?: DateTimeWithAggregatesFilter<"Stocks"> | Date | string;
  };

  export type PriceHistoryWhereInput = {
    AND?: PriceHistoryWhereInput | PriceHistoryWhereInput[];
    OR?: PriceHistoryWhereInput[];
    NOT?: PriceHistoryWhereInput | PriceHistoryWhereInput[];
    id?: UuidFilter<"PriceHistory"> | string;
    stockId?: UuidFilter<"PriceHistory"> | string;
    date?: DateTimeFilter<"PriceHistory"> | Date | string;
    price?: FloatFilter<"PriceHistory"> | number;
    stock?: XOR<StocksScalarRelationFilter, StocksWhereInput>;
  };

  export type PriceHistoryOrderByWithRelationInput = {
    id?: SortOrder;
    stockId?: SortOrder;
    date?: SortOrder;
    price?: SortOrder;
    stock?: StocksOrderByWithRelationInput;
  };

  export type PriceHistoryWhereUniqueInput = Prisma.AtLeast<
    {
      id?: string;
      AND?: PriceHistoryWhereInput | PriceHistoryWhereInput[];
      OR?: PriceHistoryWhereInput[];
      NOT?: PriceHistoryWhereInput | PriceHistoryWhereInput[];
      stockId?: UuidFilter<"PriceHistory"> | string;
      date?: DateTimeFilter<"PriceHistory"> | Date | string;
      price?: FloatFilter<"PriceHistory"> | number;
      stock?: XOR<StocksScalarRelationFilter, StocksWhereInput>;
    },
    "id"
  >;

  export type PriceHistoryOrderByWithAggregationInput = {
    id?: SortOrder;
    stockId?: SortOrder;
    date?: SortOrder;
    price?: SortOrder;
    _count?: PriceHistoryCountOrderByAggregateInput;
    _avg?: PriceHistoryAvgOrderByAggregateInput;
    _max?: PriceHistoryMaxOrderByAggregateInput;
    _min?: PriceHistoryMinOrderByAggregateInput;
    _sum?: PriceHistorySumOrderByAggregateInput;
  };

  export type PriceHistoryScalarWhereWithAggregatesInput = {
    AND?:
      | PriceHistoryScalarWhereWithAggregatesInput
      | PriceHistoryScalarWhereWithAggregatesInput[];
    OR?: PriceHistoryScalarWhereWithAggregatesInput[];
    NOT?:
      | PriceHistoryScalarWhereWithAggregatesInput
      | PriceHistoryScalarWhereWithAggregatesInput[];
    id?: UuidWithAggregatesFilter<"PriceHistory"> | string;
    stockId?: UuidWithAggregatesFilter<"PriceHistory"> | string;
    date?: DateTimeWithAggregatesFilter<"PriceHistory"> | Date | string;
    price?: FloatWithAggregatesFilter<"PriceHistory"> | number;
  };

  export type userStockWhereInput = {
    AND?: userStockWhereInput | userStockWhereInput[];
    OR?: userStockWhereInput[];
    NOT?: userStockWhereInput | userStockWhereInput[];
    id?: UuidFilter<"userStock"> | string;
    name?: StringFilter<"userStock"> | string;
    buyPrice?: FloatFilter<"userStock"> | number;
    createdAt?: DateTimeFilter<"userStock"> | Date | string;
    updatedAt?: DateTimeFilter<"userStock"> | Date | string;
  };

  export type userStockOrderByWithRelationInput = {
    id?: SortOrder;
    name?: SortOrder;
    buyPrice?: SortOrder;
    createdAt?: SortOrder;
    updatedAt?: SortOrder;
  };

  export type userStockWhereUniqueInput = Prisma.AtLeast<
    {
      id?: string;
      AND?: userStockWhereInput | userStockWhereInput[];
      OR?: userStockWhereInput[];
      NOT?: userStockWhereInput | userStockWhereInput[];
      name?: StringFilter<"userStock"> | string;
      buyPrice?: FloatFilter<"userStock"> | number;
      createdAt?: DateTimeFilter<"userStock"> | Date | string;
      updatedAt?: DateTimeFilter<"userStock"> | Date | string;
    },
    "id"
  >;

  export type userStockOrderByWithAggregationInput = {
    id?: SortOrder;
    name?: SortOrder;
    buyPrice?: SortOrder;
    createdAt?: SortOrder;
    updatedAt?: SortOrder;
    _count?: userStockCountOrderByAggregateInput;
    _avg?: userStockAvgOrderByAggregateInput;
    _max?: userStockMaxOrderByAggregateInput;
    _min?: userStockMinOrderByAggregateInput;
    _sum?: userStockSumOrderByAggregateInput;
  };

  export type userStockScalarWhereWithAggregatesInput = {
    AND?:
      | userStockScalarWhereWithAggregatesInput
      | userStockScalarWhereWithAggregatesInput[];
    OR?: userStockScalarWhereWithAggregatesInput[];
    NOT?:
      | userStockScalarWhereWithAggregatesInput
      | userStockScalarWhereWithAggregatesInput[];
    id?: UuidWithAggregatesFilter<"userStock"> | string;
    name?: StringWithAggregatesFilter<"userStock"> | string;
    buyPrice?: FloatWithAggregatesFilter<"userStock"> | number;
    createdAt?: DateTimeWithAggregatesFilter<"userStock"> | Date | string;
    updatedAt?: DateTimeWithAggregatesFilter<"userStock"> | Date | string;
  };

  export type StocksCreateInput = {
    id?: string;
    name: string;
    symbol: string;
    currentPrice: number;
    createdAt?: Date | string;
    priceHistory?: PriceHistoryCreateNestedManyWithoutStockInput;
  };

  export type StocksUncheckedCreateInput = {
    id?: string;
    name: string;
    symbol: string;
    currentPrice: number;
    createdAt?: Date | string;
    priceHistory?: PriceHistoryUncheckedCreateNestedManyWithoutStockInput;
  };

  export type StocksUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string;
    name?: StringFieldUpdateOperationsInput | string;
    symbol?: StringFieldUpdateOperationsInput | string;
    currentPrice?: FloatFieldUpdateOperationsInput | number;
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string;
    priceHistory?: PriceHistoryUpdateManyWithoutStockNestedInput;
  };

  export type StocksUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string;
    name?: StringFieldUpdateOperationsInput | string;
    symbol?: StringFieldUpdateOperationsInput | string;
    currentPrice?: FloatFieldUpdateOperationsInput | number;
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string;
    priceHistory?: PriceHistoryUncheckedUpdateManyWithoutStockNestedInput;
  };

  export type StocksCreateManyInput = {
    id?: string;
    name: string;
    symbol: string;
    currentPrice: number;
    createdAt?: Date | string;
  };

  export type StocksUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string;
    name?: StringFieldUpdateOperationsInput | string;
    symbol?: StringFieldUpdateOperationsInput | string;
    currentPrice?: FloatFieldUpdateOperationsInput | number;
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string;
  };

  export type StocksUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string;
    name?: StringFieldUpdateOperationsInput | string;
    symbol?: StringFieldUpdateOperationsInput | string;
    currentPrice?: FloatFieldUpdateOperationsInput | number;
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string;
  };

  export type PriceHistoryCreateInput = {
    id?: string;
    date: Date | string;
    price: number;
    stock: StocksCreateNestedOneWithoutPriceHistoryInput;
  };

  export type PriceHistoryUncheckedCreateInput = {
    id?: string;
    stockId: string;
    date: Date | string;
    price: number;
  };

  export type PriceHistoryUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string;
    date?: DateTimeFieldUpdateOperationsInput | Date | string;
    price?: FloatFieldUpdateOperationsInput | number;
    stock?: StocksUpdateOneRequiredWithoutPriceHistoryNestedInput;
  };

  export type PriceHistoryUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string;
    stockId?: StringFieldUpdateOperationsInput | string;
    date?: DateTimeFieldUpdateOperationsInput | Date | string;
    price?: FloatFieldUpdateOperationsInput | number;
  };

  export type PriceHistoryCreateManyInput = {
    id?: string;
    stockId: string;
    date: Date | string;
    price: number;
  };

  export type PriceHistoryUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string;
    date?: DateTimeFieldUpdateOperationsInput | Date | string;
    price?: FloatFieldUpdateOperationsInput | number;
  };

  export type PriceHistoryUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string;
    stockId?: StringFieldUpdateOperationsInput | string;
    date?: DateTimeFieldUpdateOperationsInput | Date | string;
    price?: FloatFieldUpdateOperationsInput | number;
  };

  export type userStockCreateInput = {
    id?: string;
    name: string;
    buyPrice: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
  };

  export type userStockUncheckedCreateInput = {
    id?: string;
    name: string;
    buyPrice: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
  };

  export type userStockUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string;
    name?: StringFieldUpdateOperationsInput | string;
    buyPrice?: FloatFieldUpdateOperationsInput | number;
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string;
  };

  export type userStockUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string;
    name?: StringFieldUpdateOperationsInput | string;
    buyPrice?: FloatFieldUpdateOperationsInput | number;
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string;
  };

  export type userStockCreateManyInput = {
    id?: string;
    name: string;
    buyPrice: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
  };

  export type userStockUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string;
    name?: StringFieldUpdateOperationsInput | string;
    buyPrice?: FloatFieldUpdateOperationsInput | number;
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string;
  };

  export type userStockUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string;
    name?: StringFieldUpdateOperationsInput | string;
    buyPrice?: FloatFieldUpdateOperationsInput | number;
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string;
  };

  export type UuidFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>;
    in?: string[] | ListStringFieldRefInput<$PrismaModel>;
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>;
    lt?: string | StringFieldRefInput<$PrismaModel>;
    lte?: string | StringFieldRefInput<$PrismaModel>;
    gt?: string | StringFieldRefInput<$PrismaModel>;
    gte?: string | StringFieldRefInput<$PrismaModel>;
    mode?: QueryMode;
    not?: NestedUuidFilter<$PrismaModel> | string;
  };

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>;
    in?: string[] | ListStringFieldRefInput<$PrismaModel>;
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>;
    lt?: string | StringFieldRefInput<$PrismaModel>;
    lte?: string | StringFieldRefInput<$PrismaModel>;
    gt?: string | StringFieldRefInput<$PrismaModel>;
    gte?: string | StringFieldRefInput<$PrismaModel>;
    contains?: string | StringFieldRefInput<$PrismaModel>;
    startsWith?: string | StringFieldRefInput<$PrismaModel>;
    endsWith?: string | StringFieldRefInput<$PrismaModel>;
    mode?: QueryMode;
    not?: NestedStringFilter<$PrismaModel> | string;
  };

  export type FloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>;
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>;
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>;
    lt?: number | FloatFieldRefInput<$PrismaModel>;
    lte?: number | FloatFieldRefInput<$PrismaModel>;
    gt?: number | FloatFieldRefInput<$PrismaModel>;
    gte?: number | FloatFieldRefInput<$PrismaModel>;
    not?: NestedFloatFilter<$PrismaModel> | number;
  };

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>;
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>;
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>;
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>;
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>;
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>;
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>;
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string;
  };

  export type PriceHistoryListRelationFilter = {
    every?: PriceHistoryWhereInput;
    some?: PriceHistoryWhereInput;
    none?: PriceHistoryWhereInput;
  };

  export type PriceHistoryOrderByRelationAggregateInput = {
    _count?: SortOrder;
  };

  export type StocksCountOrderByAggregateInput = {
    id?: SortOrder;
    name?: SortOrder;
    symbol?: SortOrder;
    currentPrice?: SortOrder;
    createdAt?: SortOrder;
  };

  export type StocksAvgOrderByAggregateInput = {
    currentPrice?: SortOrder;
  };

  export type StocksMaxOrderByAggregateInput = {
    id?: SortOrder;
    name?: SortOrder;
    symbol?: SortOrder;
    currentPrice?: SortOrder;
    createdAt?: SortOrder;
  };

  export type StocksMinOrderByAggregateInput = {
    id?: SortOrder;
    name?: SortOrder;
    symbol?: SortOrder;
    currentPrice?: SortOrder;
    createdAt?: SortOrder;
  };

  export type StocksSumOrderByAggregateInput = {
    currentPrice?: SortOrder;
  };

  export type UuidWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>;
    in?: string[] | ListStringFieldRefInput<$PrismaModel>;
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>;
    lt?: string | StringFieldRefInput<$PrismaModel>;
    lte?: string | StringFieldRefInput<$PrismaModel>;
    gt?: string | StringFieldRefInput<$PrismaModel>;
    gte?: string | StringFieldRefInput<$PrismaModel>;
    mode?: QueryMode;
    not?: NestedUuidWithAggregatesFilter<$PrismaModel> | string;
    _count?: NestedIntFilter<$PrismaModel>;
    _min?: NestedStringFilter<$PrismaModel>;
    _max?: NestedStringFilter<$PrismaModel>;
  };

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>;
    in?: string[] | ListStringFieldRefInput<$PrismaModel>;
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>;
    lt?: string | StringFieldRefInput<$PrismaModel>;
    lte?: string | StringFieldRefInput<$PrismaModel>;
    gt?: string | StringFieldRefInput<$PrismaModel>;
    gte?: string | StringFieldRefInput<$PrismaModel>;
    contains?: string | StringFieldRefInput<$PrismaModel>;
    startsWith?: string | StringFieldRefInput<$PrismaModel>;
    endsWith?: string | StringFieldRefInput<$PrismaModel>;
    mode?: QueryMode;
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string;
    _count?: NestedIntFilter<$PrismaModel>;
    _min?: NestedStringFilter<$PrismaModel>;
    _max?: NestedStringFilter<$PrismaModel>;
  };

  export type FloatWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>;
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>;
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>;
    lt?: number | FloatFieldRefInput<$PrismaModel>;
    lte?: number | FloatFieldRefInput<$PrismaModel>;
    gt?: number | FloatFieldRefInput<$PrismaModel>;
    gte?: number | FloatFieldRefInput<$PrismaModel>;
    not?: NestedFloatWithAggregatesFilter<$PrismaModel> | number;
    _count?: NestedIntFilter<$PrismaModel>;
    _avg?: NestedFloatFilter<$PrismaModel>;
    _sum?: NestedFloatFilter<$PrismaModel>;
    _min?: NestedFloatFilter<$PrismaModel>;
    _max?: NestedFloatFilter<$PrismaModel>;
  };

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>;
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>;
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>;
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>;
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>;
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>;
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>;
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string;
    _count?: NestedIntFilter<$PrismaModel>;
    _min?: NestedDateTimeFilter<$PrismaModel>;
    _max?: NestedDateTimeFilter<$PrismaModel>;
  };

  export type StocksScalarRelationFilter = {
    is?: StocksWhereInput;
    isNot?: StocksWhereInput;
  };

  export type PriceHistoryCountOrderByAggregateInput = {
    id?: SortOrder;
    stockId?: SortOrder;
    date?: SortOrder;
    price?: SortOrder;
  };

  export type PriceHistoryAvgOrderByAggregateInput = {
    price?: SortOrder;
  };

  export type PriceHistoryMaxOrderByAggregateInput = {
    id?: SortOrder;
    stockId?: SortOrder;
    date?: SortOrder;
    price?: SortOrder;
  };

  export type PriceHistoryMinOrderByAggregateInput = {
    id?: SortOrder;
    stockId?: SortOrder;
    date?: SortOrder;
    price?: SortOrder;
  };

  export type PriceHistorySumOrderByAggregateInput = {
    price?: SortOrder;
  };

  export type userStockCountOrderByAggregateInput = {
    id?: SortOrder;
    name?: SortOrder;
    buyPrice?: SortOrder;
    createdAt?: SortOrder;
    updatedAt?: SortOrder;
  };

  export type userStockAvgOrderByAggregateInput = {
    buyPrice?: SortOrder;
  };

  export type userStockMaxOrderByAggregateInput = {
    id?: SortOrder;
    name?: SortOrder;
    buyPrice?: SortOrder;
    createdAt?: SortOrder;
    updatedAt?: SortOrder;
  };

  export type userStockMinOrderByAggregateInput = {
    id?: SortOrder;
    name?: SortOrder;
    buyPrice?: SortOrder;
    createdAt?: SortOrder;
    updatedAt?: SortOrder;
  };

  export type userStockSumOrderByAggregateInput = {
    buyPrice?: SortOrder;
  };

  export type PriceHistoryCreateNestedManyWithoutStockInput = {
    create?:
      | XOR<
          PriceHistoryCreateWithoutStockInput,
          PriceHistoryUncheckedCreateWithoutStockInput
        >
      | PriceHistoryCreateWithoutStockInput[]
      | PriceHistoryUncheckedCreateWithoutStockInput[];
    connectOrCreate?:
      | PriceHistoryCreateOrConnectWithoutStockInput
      | PriceHistoryCreateOrConnectWithoutStockInput[];
    createMany?: PriceHistoryCreateManyStockInputEnvelope;
    connect?: PriceHistoryWhereUniqueInput | PriceHistoryWhereUniqueInput[];
  };

  export type PriceHistoryUncheckedCreateNestedManyWithoutStockInput = {
    create?:
      | XOR<
          PriceHistoryCreateWithoutStockInput,
          PriceHistoryUncheckedCreateWithoutStockInput
        >
      | PriceHistoryCreateWithoutStockInput[]
      | PriceHistoryUncheckedCreateWithoutStockInput[];
    connectOrCreate?:
      | PriceHistoryCreateOrConnectWithoutStockInput
      | PriceHistoryCreateOrConnectWithoutStockInput[];
    createMany?: PriceHistoryCreateManyStockInputEnvelope;
    connect?: PriceHistoryWhereUniqueInput | PriceHistoryWhereUniqueInput[];
  };

  export type StringFieldUpdateOperationsInput = {
    set?: string;
  };

  export type FloatFieldUpdateOperationsInput = {
    set?: number;
    increment?: number;
    decrement?: number;
    multiply?: number;
    divide?: number;
  };

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string;
  };

  export type PriceHistoryUpdateManyWithoutStockNestedInput = {
    create?:
      | XOR<
          PriceHistoryCreateWithoutStockInput,
          PriceHistoryUncheckedCreateWithoutStockInput
        >
      | PriceHistoryCreateWithoutStockInput[]
      | PriceHistoryUncheckedCreateWithoutStockInput[];
    connectOrCreate?:
      | PriceHistoryCreateOrConnectWithoutStockInput
      | PriceHistoryCreateOrConnectWithoutStockInput[];
    upsert?:
      | PriceHistoryUpsertWithWhereUniqueWithoutStockInput
      | PriceHistoryUpsertWithWhereUniqueWithoutStockInput[];
    createMany?: PriceHistoryCreateManyStockInputEnvelope;
    set?: PriceHistoryWhereUniqueInput | PriceHistoryWhereUniqueInput[];
    disconnect?: PriceHistoryWhereUniqueInput | PriceHistoryWhereUniqueInput[];
    delete?: PriceHistoryWhereUniqueInput | PriceHistoryWhereUniqueInput[];
    connect?: PriceHistoryWhereUniqueInput | PriceHistoryWhereUniqueInput[];
    update?:
      | PriceHistoryUpdateWithWhereUniqueWithoutStockInput
      | PriceHistoryUpdateWithWhereUniqueWithoutStockInput[];
    updateMany?:
      | PriceHistoryUpdateManyWithWhereWithoutStockInput
      | PriceHistoryUpdateManyWithWhereWithoutStockInput[];
    deleteMany?: PriceHistoryScalarWhereInput | PriceHistoryScalarWhereInput[];
  };

  export type PriceHistoryUncheckedUpdateManyWithoutStockNestedInput = {
    create?:
      | XOR<
          PriceHistoryCreateWithoutStockInput,
          PriceHistoryUncheckedCreateWithoutStockInput
        >
      | PriceHistoryCreateWithoutStockInput[]
      | PriceHistoryUncheckedCreateWithoutStockInput[];
    connectOrCreate?:
      | PriceHistoryCreateOrConnectWithoutStockInput
      | PriceHistoryCreateOrConnectWithoutStockInput[];
    upsert?:
      | PriceHistoryUpsertWithWhereUniqueWithoutStockInput
      | PriceHistoryUpsertWithWhereUniqueWithoutStockInput[];
    createMany?: PriceHistoryCreateManyStockInputEnvelope;
    set?: PriceHistoryWhereUniqueInput | PriceHistoryWhereUniqueInput[];
    disconnect?: PriceHistoryWhereUniqueInput | PriceHistoryWhereUniqueInput[];
    delete?: PriceHistoryWhereUniqueInput | PriceHistoryWhereUniqueInput[];
    connect?: PriceHistoryWhereUniqueInput | PriceHistoryWhereUniqueInput[];
    update?:
      | PriceHistoryUpdateWithWhereUniqueWithoutStockInput
      | PriceHistoryUpdateWithWhereUniqueWithoutStockInput[];
    updateMany?:
      | PriceHistoryUpdateManyWithWhereWithoutStockInput
      | PriceHistoryUpdateManyWithWhereWithoutStockInput[];
    deleteMany?: PriceHistoryScalarWhereInput | PriceHistoryScalarWhereInput[];
  };

  export type StocksCreateNestedOneWithoutPriceHistoryInput = {
    create?: XOR<
      StocksCreateWithoutPriceHistoryInput,
      StocksUncheckedCreateWithoutPriceHistoryInput
    >;
    connectOrCreate?: StocksCreateOrConnectWithoutPriceHistoryInput;
    connect?: StocksWhereUniqueInput;
  };

  export type StocksUpdateOneRequiredWithoutPriceHistoryNestedInput = {
    create?: XOR<
      StocksCreateWithoutPriceHistoryInput,
      StocksUncheckedCreateWithoutPriceHistoryInput
    >;
    connectOrCreate?: StocksCreateOrConnectWithoutPriceHistoryInput;
    upsert?: StocksUpsertWithoutPriceHistoryInput;
    connect?: StocksWhereUniqueInput;
    update?: XOR<
      XOR<
        StocksUpdateToOneWithWhereWithoutPriceHistoryInput,
        StocksUpdateWithoutPriceHistoryInput
      >,
      StocksUncheckedUpdateWithoutPriceHistoryInput
    >;
  };

  export type NestedUuidFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>;
    in?: string[] | ListStringFieldRefInput<$PrismaModel>;
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>;
    lt?: string | StringFieldRefInput<$PrismaModel>;
    lte?: string | StringFieldRefInput<$PrismaModel>;
    gt?: string | StringFieldRefInput<$PrismaModel>;
    gte?: string | StringFieldRefInput<$PrismaModel>;
    not?: NestedUuidFilter<$PrismaModel> | string;
  };

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>;
    in?: string[] | ListStringFieldRefInput<$PrismaModel>;
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>;
    lt?: string | StringFieldRefInput<$PrismaModel>;
    lte?: string | StringFieldRefInput<$PrismaModel>;
    gt?: string | StringFieldRefInput<$PrismaModel>;
    gte?: string | StringFieldRefInput<$PrismaModel>;
    contains?: string | StringFieldRefInput<$PrismaModel>;
    startsWith?: string | StringFieldRefInput<$PrismaModel>;
    endsWith?: string | StringFieldRefInput<$PrismaModel>;
    not?: NestedStringFilter<$PrismaModel> | string;
  };

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>;
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>;
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>;
    lt?: number | FloatFieldRefInput<$PrismaModel>;
    lte?: number | FloatFieldRefInput<$PrismaModel>;
    gt?: number | FloatFieldRefInput<$PrismaModel>;
    gte?: number | FloatFieldRefInput<$PrismaModel>;
    not?: NestedFloatFilter<$PrismaModel> | number;
  };

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>;
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>;
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>;
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>;
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>;
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>;
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>;
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string;
  };

  export type NestedUuidWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>;
    in?: string[] | ListStringFieldRefInput<$PrismaModel>;
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>;
    lt?: string | StringFieldRefInput<$PrismaModel>;
    lte?: string | StringFieldRefInput<$PrismaModel>;
    gt?: string | StringFieldRefInput<$PrismaModel>;
    gte?: string | StringFieldRefInput<$PrismaModel>;
    not?: NestedUuidWithAggregatesFilter<$PrismaModel> | string;
    _count?: NestedIntFilter<$PrismaModel>;
    _min?: NestedStringFilter<$PrismaModel>;
    _max?: NestedStringFilter<$PrismaModel>;
  };

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>;
    in?: number[] | ListIntFieldRefInput<$PrismaModel>;
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>;
    lt?: number | IntFieldRefInput<$PrismaModel>;
    lte?: number | IntFieldRefInput<$PrismaModel>;
    gt?: number | IntFieldRefInput<$PrismaModel>;
    gte?: number | IntFieldRefInput<$PrismaModel>;
    not?: NestedIntFilter<$PrismaModel> | number;
  };

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>;
    in?: string[] | ListStringFieldRefInput<$PrismaModel>;
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>;
    lt?: string | StringFieldRefInput<$PrismaModel>;
    lte?: string | StringFieldRefInput<$PrismaModel>;
    gt?: string | StringFieldRefInput<$PrismaModel>;
    gte?: string | StringFieldRefInput<$PrismaModel>;
    contains?: string | StringFieldRefInput<$PrismaModel>;
    startsWith?: string | StringFieldRefInput<$PrismaModel>;
    endsWith?: string | StringFieldRefInput<$PrismaModel>;
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string;
    _count?: NestedIntFilter<$PrismaModel>;
    _min?: NestedStringFilter<$PrismaModel>;
    _max?: NestedStringFilter<$PrismaModel>;
  };

  export type NestedFloatWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>;
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>;
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>;
    lt?: number | FloatFieldRefInput<$PrismaModel>;
    lte?: number | FloatFieldRefInput<$PrismaModel>;
    gt?: number | FloatFieldRefInput<$PrismaModel>;
    gte?: number | FloatFieldRefInput<$PrismaModel>;
    not?: NestedFloatWithAggregatesFilter<$PrismaModel> | number;
    _count?: NestedIntFilter<$PrismaModel>;
    _avg?: NestedFloatFilter<$PrismaModel>;
    _sum?: NestedFloatFilter<$PrismaModel>;
    _min?: NestedFloatFilter<$PrismaModel>;
    _max?: NestedFloatFilter<$PrismaModel>;
  };

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>;
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>;
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>;
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>;
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>;
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>;
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>;
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string;
    _count?: NestedIntFilter<$PrismaModel>;
    _min?: NestedDateTimeFilter<$PrismaModel>;
    _max?: NestedDateTimeFilter<$PrismaModel>;
  };

  export type PriceHistoryCreateWithoutStockInput = {
    id?: string;
    date: Date | string;
    price: number;
  };

  export type PriceHistoryUncheckedCreateWithoutStockInput = {
    id?: string;
    date: Date | string;
    price: number;
  };

  export type PriceHistoryCreateOrConnectWithoutStockInput = {
    where: PriceHistoryWhereUniqueInput;
    create: XOR<
      PriceHistoryCreateWithoutStockInput,
      PriceHistoryUncheckedCreateWithoutStockInput
    >;
  };

  export type PriceHistoryCreateManyStockInputEnvelope = {
    data: PriceHistoryCreateManyStockInput | PriceHistoryCreateManyStockInput[];
    skipDuplicates?: boolean;
  };

  export type PriceHistoryUpsertWithWhereUniqueWithoutStockInput = {
    where: PriceHistoryWhereUniqueInput;
    update: XOR<
      PriceHistoryUpdateWithoutStockInput,
      PriceHistoryUncheckedUpdateWithoutStockInput
    >;
    create: XOR<
      PriceHistoryCreateWithoutStockInput,
      PriceHistoryUncheckedCreateWithoutStockInput
    >;
  };

  export type PriceHistoryUpdateWithWhereUniqueWithoutStockInput = {
    where: PriceHistoryWhereUniqueInput;
    data: XOR<
      PriceHistoryUpdateWithoutStockInput,
      PriceHistoryUncheckedUpdateWithoutStockInput
    >;
  };

  export type PriceHistoryUpdateManyWithWhereWithoutStockInput = {
    where: PriceHistoryScalarWhereInput;
    data: XOR<
      PriceHistoryUpdateManyMutationInput,
      PriceHistoryUncheckedUpdateManyWithoutStockInput
    >;
  };

  export type PriceHistoryScalarWhereInput = {
    AND?: PriceHistoryScalarWhereInput | PriceHistoryScalarWhereInput[];
    OR?: PriceHistoryScalarWhereInput[];
    NOT?: PriceHistoryScalarWhereInput | PriceHistoryScalarWhereInput[];
    id?: UuidFilter<"PriceHistory"> | string;
    stockId?: UuidFilter<"PriceHistory"> | string;
    date?: DateTimeFilter<"PriceHistory"> | Date | string;
    price?: FloatFilter<"PriceHistory"> | number;
  };

  export type StocksCreateWithoutPriceHistoryInput = {
    id?: string;
    name: string;
    symbol: string;
    currentPrice: number;
    createdAt?: Date | string;
  };

  export type StocksUncheckedCreateWithoutPriceHistoryInput = {
    id?: string;
    name: string;
    symbol: string;
    currentPrice: number;
    createdAt?: Date | string;
  };

  export type StocksCreateOrConnectWithoutPriceHistoryInput = {
    where: StocksWhereUniqueInput;
    create: XOR<
      StocksCreateWithoutPriceHistoryInput,
      StocksUncheckedCreateWithoutPriceHistoryInput
    >;
  };

  export type StocksUpsertWithoutPriceHistoryInput = {
    update: XOR<
      StocksUpdateWithoutPriceHistoryInput,
      StocksUncheckedUpdateWithoutPriceHistoryInput
    >;
    create: XOR<
      StocksCreateWithoutPriceHistoryInput,
      StocksUncheckedCreateWithoutPriceHistoryInput
    >;
    where?: StocksWhereInput;
  };

  export type StocksUpdateToOneWithWhereWithoutPriceHistoryInput = {
    where?: StocksWhereInput;
    data: XOR<
      StocksUpdateWithoutPriceHistoryInput,
      StocksUncheckedUpdateWithoutPriceHistoryInput
    >;
  };

  export type StocksUpdateWithoutPriceHistoryInput = {
    id?: StringFieldUpdateOperationsInput | string;
    name?: StringFieldUpdateOperationsInput | string;
    symbol?: StringFieldUpdateOperationsInput | string;
    currentPrice?: FloatFieldUpdateOperationsInput | number;
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string;
  };

  export type StocksUncheckedUpdateWithoutPriceHistoryInput = {
    id?: StringFieldUpdateOperationsInput | string;
    name?: StringFieldUpdateOperationsInput | string;
    symbol?: StringFieldUpdateOperationsInput | string;
    currentPrice?: FloatFieldUpdateOperationsInput | number;
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string;
  };

  export type PriceHistoryCreateManyStockInput = {
    id?: string;
    date: Date | string;
    price: number;
  };

  export type PriceHistoryUpdateWithoutStockInput = {
    id?: StringFieldUpdateOperationsInput | string;
    date?: DateTimeFieldUpdateOperationsInput | Date | string;
    price?: FloatFieldUpdateOperationsInput | number;
  };

  export type PriceHistoryUncheckedUpdateWithoutStockInput = {
    id?: StringFieldUpdateOperationsInput | string;
    date?: DateTimeFieldUpdateOperationsInput | Date | string;
    price?: FloatFieldUpdateOperationsInput | number;
  };

  export type PriceHistoryUncheckedUpdateManyWithoutStockInput = {
    id?: StringFieldUpdateOperationsInput | string;
    date?: DateTimeFieldUpdateOperationsInput | Date | string;
    price?: FloatFieldUpdateOperationsInput | number;
  };

  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number;
  };

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF;
}
