#ifndef APOLO_AB2_H
#define APOLO_AB2_H

#include <stddef.h>
#include <stdint.h>

#ifdef __cplusplus
extern "C" {
#endif

#if defined(__SIZEOF_INT128__)
typedef unsigned __int128 ab2_u128;
#else
#error "AB2 prototype currently requires compiler support for unsigned __int128; a portable two-limb implementation is planned."
#endif

typedef enum {
    AB2_OK = 0,
    AB2_ERR_ARGUMENT = -1,
    AB2_ERR_RANGE = -2,
    AB2_ERR_IO = -3,
    AB2_ERR_FORMAT = -4,
    AB2_ERR_NO_SPACE = -5,
    AB2_ERR_UNSUPPORTED = -6
} ab2_status;

typedef struct {
    ab2_u128 logical_size_bytes;
    uint32_t cluster_size;
} ab2_create_options;

typedef struct ab2_disk ab2_disk;

/* The v0.1 prototype is an interface scaffold, not yet a durable disk driver. */
ab2_status ab2_create(const char *path,
                      const ab2_create_options *options,
                      ab2_disk **out_disk);
ab2_status ab2_open(const char *path, ab2_disk **out_disk);
ab2_status ab2_read(ab2_disk *disk, ab2_u128 logical_offset,
                    void *buffer, size_t length);
ab2_status ab2_write(ab2_disk *disk, ab2_u128 logical_offset,
                     const void *buffer, size_t length);
void ab2_close(ab2_disk *disk);

#ifdef __cplusplus
}
#endif
#endif
