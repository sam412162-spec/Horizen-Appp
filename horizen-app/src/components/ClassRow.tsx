import { Image } from 'expo-image';
import { View } from 'react-native';

import type { ClassSession } from '@/data';
import { colors, edge, radius } from '@/theme';
import { dayShort, formatTime } from '@/utils/date';
import { Glass } from './Glass';
import { Icon } from './Icon';
import { Txt } from './Txt';
import { NewBadge, tapFeedback, Touchable } from './ui';

/** "60 min • All levels • Gardens" from whatever the class has; empty when none is known. */
function lengthAndLevel(session: ClassSession) {
  return [session.durationMin ? `${session.durationMin} min` : null, session.levelLabel, session.club]
    .filter(Boolean)
    .join(' • ');
}

/** Class name with the "NEW" label beside it when applicable. */
function ClassName({ session }: { session: ClassSession }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 7 }}>
      <Txt weight="extrabold" size={15} numberOfLines={1} style={{ flexShrink: 1 }}>
        {session.name}
      </Txt>
      {session.isNew && <NewBadge />}
    </View>
  );
}

/** Timetable row on the Classes screen. */
export function ClassRow({
  session,
  bookmarked,
  onToggleBookmark,
  onPress,
}: {
  session: ClassSession;
  bookmarked: boolean;
  onToggleBookmark: () => void;
  onPress: () => void;
}) {
  const details = lengthAndLevel(session);
  return (
    <Glass
      elevated="soft"
      rounded={radius.card}
      style={{ padding: 12, flexDirection: 'row', alignItems: 'center', gap: 14 }}
    >
      <Txt weight="extrabold" size={13} style={{ width: 46, textAlign: 'center' }}>
        {formatTime(new Date(session.startsAt))}
      </Txt>
      <Touchable
        onPress={onPress}
        style={{ flex: 1, gap: 2, alignSelf: 'stretch', justifyContent: 'center' }}
        accessibilityRole="button"
        accessibilityLabel={`${session.name}${session.isNew ? ', new' : ''} class details`}
      >
        <ClassName session={session} />
        {!!details && (
          <Txt weight="semibold" size={12} color={colors.muted}>
            {details}
          </Txt>
        )}
        {session.coach && (
          <Txt weight="semibold" size={11.5} color={colors.faint}>
            Coach {session.coach.firstName}
          </Txt>
        )}
      </Touchable>
      <View
        style={{
          width: 76,
          height: 66,
          borderRadius: radius.md,
          borderCurve: 'continuous',
          overflow: 'hidden',
          backgroundColor: '#161211',
        }}
      >
        {/* The coach's headshot when there is one, otherwise the class photo. */}
        <Image
          source={session.coach?.photo ?? session.photo}
          style={{ width: '100%', height: '100%' }}
          contentFit="cover"
          contentPosition={session.coach?.photo ? { top: '20%', left: '50%' } : 'center'}
        />
        <Touchable
          onPress={() => {
            tapFeedback();
            onToggleBookmark();
          }}
          hitSlop={10}
          accessibilityRole="button"
          accessibilityLabel={bookmarked ? 'Remove bookmark' : 'Bookmark class'}
          accessibilityState={{ selected: bookmarked }}
          style={{
            position: 'absolute',
            top: 5,
            right: 5,
            width: 24,
            height: 24,
            borderRadius: 12,
            borderCurve: 'continuous',
            borderWidth: 1,
            borderColor: edge.divider,
            backgroundColor: bookmarked ? 'rgba(198,173,157,0.95)' : 'rgba(255,255,255,0.35)',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Icon name="bookmark" size={11} color={bookmarked ? colors.ink : '#fff'} filled={bookmarked} />
        </Touchable>
      </View>
    </Glass>
  );
}

/** Row on the My schedule screen with a date tile. */
export function BookingRow({ session, onPress }: { session: ClassSession; onPress: () => void }) {
  const start = new Date(session.startsAt);
  const details = [
    session.coach ? `Coach ${session.coach.firstName}` : null,
    session.durationMin ? `${session.durationMin} min` : null,
  ]
    .filter(Boolean)
    .join(' • ');
  return (
    <Touchable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${session.name}${session.isNew ? ', new' : ''} class details`}
    >
      <Glass
        elevated="soft"
        rounded={radius.card}
        style={{ padding: 12, flexDirection: 'row', alignItems: 'center', gap: 14 }}
      >
        <View
          style={{
            width: 50,
            alignItems: 'center',
            gap: 2,
            backgroundColor: colors.pinkTile,
            borderWidth: 1,
            borderColor: 'rgba(255,255,255,0.6)',
            borderRadius: radius.md,
            borderCurve: 'continuous',
            paddingVertical: 11,
          }}
        >
          <Txt weight="extrabold" size={9} tracking={1.2} color={colors.roseDeep}>
            {dayShort(start)}
          </Txt>
          <Txt weight="extrabold" size={16}>
            {start.getDate()}
          </Txt>
        </View>
        <View style={{ flex: 1, gap: 2 }}>
          <Txt weight="bold" size={12} color={colors.muted}>
            {formatTime(start)}
          </Txt>
          <ClassName session={session} />
          {!!details && (
            <Txt weight="semibold" size={11.5} color={colors.faint}>
              {details}
            </Txt>
          )}
        </View>
        <Image
          source={session.coach?.photo ?? session.photo}
          style={{ width: 68, height: 60, borderRadius: radius.md, backgroundColor: '#161211' }}
          contentFit="cover"
          contentPosition={session.coach?.photo ? { top: '20%', left: '50%' } : 'center'}
        />
      </Glass>
    </Touchable>
  );
}
