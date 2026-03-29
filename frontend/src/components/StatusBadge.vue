<template>
    <span :class="badgeClass">{{ status }}</span>
</template>

<script>
export default {
    name: "StatusBadge",
    props: ["status"],
    computed: {
        badgeClass() {
            switch(this.status) {
                case "Applied":
                    return "badge applied";
                case "Interview":
                    return "badge interview";
                case "Offer":
                    return "badge offer";
                case "Rejected":
                    return "badge rejected";
                default:
                    return "badge";

            }
        },
    },
};

</script>

<style scoped>
    .badge {
        padding: 4px 10px;
        border-radius:6px;
        font-weight:bold;
        font-size: 12px;
    }
    .applied {
        background: #e3f2fd;
        color: #1565c0;
    }
    .interview {
        background: #fff3cd;
        color: #856404
    }
    .offer {
        background: #d4edda;
        color: #155724;
    }
    .rejected {
        background: #f8d7da;
        color: #721c24;
    }
</style>
