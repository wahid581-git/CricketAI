import math


def calculate_angle(a, b, c):
    """
    Calculate the angle ABC in degrees.
    a, b, c are (x, y, z) tuples.
    """

    ba = (
        a[0] - b[0],
        a[1] - b[1],
    )

    bc = (
        c[0] - b[0],
        c[1] - b[1],
    )

    dot = ba[0] * bc[0] + ba[1] * bc[1]

    mag1 = math.sqrt(ba[0] ** 2 + ba[1] ** 2)
    mag2 = math.sqrt(bc[0] ** 2 + bc[1] ** 2)

    if mag1 == 0 or mag2 == 0:
        return 0

    cos_theta = dot / (mag1 * mag2)
    cos_theta = max(-1, min(1, cos_theta))

    return math.degrees(math.acos(cos_theta))
